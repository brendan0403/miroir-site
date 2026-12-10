/**
 * Netlify Function : reçoit le formulaire de contact (POST /api/contact)
 * et envoie la demande par e-mail via Resend.
 *
 * Variables d'environnement à définir dans Netlify (Site configuration > Environment variables),
 * et dans un fichier .env (non versionné) pour les essais en local avec `netlify dev` :
 *   RESEND_API_KEY            clé API Resend (secret, jamais dans le code)
 *   CONTACT_DESTINATAIRES     adresses qui reçoivent les demandes, séparées par des virgules
 *   CONTACT_EXPEDITEUR        adresse d'envoi sur un domaine vérifié dans Resend,
 *                             ex. « Site Miroir <site@slicewin.com> »
 *   TURNSTILE_SECRET_KEY      clé secrète Cloudflare Turnstile (secret, portée Functions)
 *   PUBLIC_TURNSTILE_SITE_KEY clé de site Turnstile, lue au build par la page Contact
 */

declare const Netlify: { env: { get(nom: string): string | undefined } };

export const config = { path: '/api/contact', method: 'POST' };

const DELAI_MIN_MS = 3_000;
const DELAI_MAX_MS = 12 * 60 * 60 * 1000;
const ECART_HORLOGE_MAX_MS = 24 * 60 * 60 * 1000;

const reponse = (corps: Record<string, unknown>, statut = 200) =>
  new Response(JSON.stringify(corps), { status: statut, headers: { 'Content-Type': 'application/json' } });

const echapper = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// L'horodatage est posé dans le navigateur : on compare la durée de saisie, pas deux horloges.
// « absent » : envoi direct, sans passer par la page. « invalide » : trop court, trop ancien, ou horloge aberrante.
const verifierDelai = (charge: string, envoi: string): 'ok' | 'absent' | 'invalide' => {
  if (!charge || !envoi) return 'absent';
  const debut = Number(charge);
  const fin = Number(envoi);
  if (!Number.isFinite(debut) || !Number.isFinite(fin)) return 'absent';
  const duree = fin - debut;
  const ecartHorloge = Math.abs(Date.now() - fin);
  if (duree < DELAI_MIN_MS || duree > DELAI_MAX_MS || ecartHorloge > ECART_HORLOGE_MAX_MS) return 'invalide';
  return 'ok';
};

const turnstileValide = async (jeton: string, ip: string, secret: string) => {
  if (!jeton) return false;
  const corps = new URLSearchParams({ secret, response: jeton });
  if (ip) corps.set('remoteip', ip);
  const verif = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: corps,
  });
  if (!verif.ok) return false;
  const resultat = (await verif.json()) as { success?: boolean };
  return resultat.success === true;
};

export default async (request: Request): Promise<Response> => {
  const env = {
    RESEND_API_KEY: Netlify.env.get('RESEND_API_KEY') ?? '',
    CONTACT_DESTINATAIRES: Netlify.env.get('CONTACT_DESTINATAIRES') ?? '',
    CONTACT_EXPEDITEUR: Netlify.env.get('CONTACT_EXPEDITEUR') ?? '',
    TURNSTILE_SECRET_KEY: Netlify.env.get('TURNSTILE_SECRET_KEY') ?? '',
  };
  if (!env.RESEND_API_KEY || !env.CONTACT_DESTINATAIRES || !env.CONTACT_EXPEDITEUR || !env.TURNSTILE_SECRET_KEY) {
    return reponse({ ok: false, erreur: 'configuration' }, 500);
  }

  const d = await request.formData();
  const champ = (nom: string) => String(d.get(nom) ?? '').trim().slice(0, 5000);

  // Piège à robots : ce champ est hors écran, un visiteur ne le remplit pas.
  // Réponse identique à un envoi réussi, pour ne pas renseigner le robot.
  if (champ('site_web')) return reponse({ ok: true });

  const delai = verifierDelai(champ('charge_le'), champ('envoye_le'));
  if (delai === 'absent') return reponse({ ok: true });
  if (delai === 'invalide') return reponse({ ok: false, erreur: 'delai' }, 400);

  const demande = {
    nom: champ('nom'),
    entreprise: champ('entreprise'),
    email: champ('email'),
    telephone: champ('telephone'),
    message: champ('message'),
  };
  if (!demande.nom || !demande.entreprise || !demande.telephone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demande.email)) {
    return reponse({ ok: false, erreur: 'champs' }, 400);
  }

  const ip = request.headers.get('x-nf-client-connection-ip') ?? '';
  const jeton = String(d.get('cf-turnstile-response') ?? '').trim();
  if (!(await turnstileValide(jeton, ip, env.TURNSTILE_SECRET_KEY))) {
    return reponse({ ok: false, erreur: 'turnstile' }, 400);
  }

  const lignes: [string, string][] = [
    ['Nom', demande.nom],
    ['Entreprise', demande.entreprise],
    ['E-mail', demande.email],
    ['Téléphone', demande.telephone],
    ['Message', demande.message || '(aucun message)'],
  ];
  const html = lignes
    .map(([l, v]) => `<p><strong>${l} :</strong><br>${echapper(v).replace(/\n/g, '<br>')}</p>`)
    .join('');
  const text = lignes.map(([l, v]) => `${l} : ${v}`).join('\n');

  const envoi = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_EXPEDITEUR,
      to: env.CONTACT_DESTINATAIRES.split(',').map((a) => a.trim()).filter(Boolean),
      reply_to: demande.email,
      subject: `Nouvelle demande de contact : ${demande.entreprise}`,
      html,
      text,
    }),
  });

  if (!envoi.ok) return reponse({ ok: false, erreur: 'envoi' }, 502);
  return reponse({ ok: true });
};

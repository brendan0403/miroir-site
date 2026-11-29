/**
 * Cloudflare Pages Function : reçoit le formulaire de contact (POST /api/contact)
 * et envoie la demande par e-mail via Resend.
 *
 * Variables d'environnement à définir dans Cloudflare Pages (Settings > Variables and Secrets),
 * et dans un fichier .dev.vars (non versionné) pour les essais en local :
 *   RESEND_API_KEY         clé API Resend (secret, jamais dans le code)
 *   CONTACT_DESTINATAIRES  adresses qui reçoivent les demandes, séparées par des virgules
 *   CONTACT_EXPEDITEUR     adresse d'envoi sur un domaine vérifié dans Resend,
 *                          ex. « Site Miroir <site@miroir.fr> »
 */

interface Env {
  RESEND_API_KEY: string;
  CONTACT_DESTINATAIRES: string;
  CONTACT_EXPEDITEUR: string;
}

interface Contexte {
  request: Request;
  env: Env;
}

const reponse = (corps: Record<string, unknown>, statut = 200) =>
  new Response(JSON.stringify(corps), { status: statut, headers: { 'Content-Type': 'application/json' } });

const echapper = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const onRequestPost = async ({ request, env }: Contexte): Promise<Response> => {
  if (!env.RESEND_API_KEY || !env.CONTACT_DESTINATAIRES || !env.CONTACT_EXPEDITEUR) {
    return reponse({ ok: false, erreur: 'configuration' }, 500);
  }

  const d = await request.formData();
  const champ = (nom: string) => String(d.get(nom) ?? '').trim().slice(0, 5000);

  // Piège à robots : ce champ est caché aux visiteurs, un robot le remplit.
  if (champ('site_web')) return reponse({ ok: true });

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

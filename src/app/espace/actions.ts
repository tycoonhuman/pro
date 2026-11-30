"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { EtatProfil } from "@/components/profil-artisan";
import { demanderConnexion, inscrireArtisan, modifierProfil, ouvrirSessionGmao, repondreAnnonce } from "@/lib/gmao";
import { fermerSessionArtisan, ouvrirSessionArtisan, sessionArtisan } from "@/lib/session";

const INDISPONIBLE = "Le service est indisponible. Réessayez dans un instant.";

/** Les champs du profil, tels que la GMAO les attend. Elle revalide tout : rien n'est cru ici. */
function lireProfil(formData: FormData): Record<string, unknown> {
  const lire = (nom: string) => String(formData.get(nom) ?? "").trim();
  return {
    societe: lire("societe"),
    contact: lire("contact"),
    telephone: lire("telephone"),
    email: lire("email"),
    siret: lire("siret"),
    metiers: formData.getAll("metiers").map(String),
    ville: lire("ville"),
    rayon: Number(formData.get("rayon") ?? 30),
    lat: Number(formData.get("lat")) || null,
    lon: Number(formData.get("lon")) || null,
    alertes: formData.get("alertes") === "on",
    pause: formData.get("pause") === "on",
    accord: formData.get("accord") === "on",
  };
}

/** « Devenir partenaire » : la fiche est créée, le lien de connexion part par mail. */
export async function inscrire(_avant: EtatProfil, formData: FormData): Promise<EtatProfil> {
  try {
    return await inscrireArtisan(lireProfil(formData));
  } catch {
    return { ok: false, message: INDISPONIBLE };
  }
}

export async function demanderLien(_avant: EtatProfil, formData: FormData): Promise<EtatProfil> {
  try {
    return await demanderConnexion(String(formData.get("email") ?? ""));
  } catch {
    return { ok: false, message: INDISPONIBLE };
  }
}

/**
 * Le bouton de la page du lien : c'est lui, et non l'ouverture de la page, qui
 * consomme le lien. Une messagerie qui prévisualise l'adresse ne le brûle pas.
 */
export async function entrer(jeton: string) {
  const resultat = await ouvrirSessionGmao(jeton).catch(() => null);
  const artisanId = resultat?.ok ? resultat.donnees?.artisanId : null;
  if (!artisanId || !(await ouvrirSessionArtisan(artisanId))) redirect("/connexion?lien=perime");
  redirect("/espace");
}

export async function quitter() {
  await fermerSessionArtisan();
  redirect("/");
}

/** Chaque action relit la session : une action serveur est appelable de partout. */
export async function enregistrerProfil(_avant: EtatProfil, formData: FormData): Promise<EtatProfil> {
  const artisanId = await sessionArtisan();
  if (!artisanId) return { ok: false, message: "Votre session a expiré. Reconnectez-vous." };
  try {
    const resultat = await modifierProfil(artisanId, lireProfil(formData));
    if (resultat.ok) revalidatePath("/espace");
    return resultat;
  } catch {
    return { ok: false, message: INDISPONIBLE };
  }
}

/** « Je réponds » : l'artisan reçoit sa demande de prix, et on l'emmène dans son salon. */
export async function repondre(annonceId: string) {
  const artisanId = await sessionArtisan();
  if (!artisanId) redirect("/connexion");
  const resultat = await repondreAnnonce(artisanId, annonceId).catch(() => null);
  if (!resultat?.ok || !resultat.token) redirect("/espace?annonce=close");
  redirect(`/offre/${encodeURIComponent(resultat.token)}`);
}

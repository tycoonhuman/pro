"use client";

import { useActionState } from "react";

import { ChampVille } from "@/components/champs-artisan";
import type { ProfilArtisan } from "@/lib/gmao";
import { METIERS_ARTISAN } from "@/lib/metiers";

const CHAMP = "mt-1 w-full rounded-xl border border-trait bg-white px-3 py-2.5 text-[15px]";
const LIBELLE = "block text-sm font-medium";
const RAYONS = [10, 20, 30, 50, 80, 100];

export type EtatProfil = { ok: boolean; message: string } | null;

/**
 * Le profil d'un artisan (D-163) : le même formulaire pour « Devenir
 * partenaire » (sans `profil`, le mail est demandé) et pour « Mon profil »
 * (le mail sert d'identité et ne se change pas ici).
 */
export function FormulaireProfil({
  action,
  profil,
}: {
  action: (avant: EtatProfil, formData: FormData) => Promise<EtatProfil>;
  profil?: ProfilArtisan;
}) {
  const [etat, envoyer, envoi] = useActionState(action, null);
  const inscription = !profil;
  const rayons = profil && !RAYONS.includes(profil.rayonKm) ? [...RAYONS, profil.rayonKm].sort((a, b) => a - b) : RAYONS;

  // Après l'inscription, le formulaire laisse la place au message : la suite se passe dans la boîte mail.
  if (inscription && etat?.ok) {
    return (
      <div role="status" className="rounded-2xl border border-brand-line bg-brand-soft p-4">
        <p className="text-base font-semibold">Regardez votre boîte mail</p>
        <p className="mt-1 text-[15px] text-slate-800">{etat.message}</p>
        <p className="mt-2 text-sm text-slate-600">Pensez à regarder dans les courriers indésirables.</p>
      </div>
    );
  }

  return (
    <form action={envoyer} className="space-y-4 rounded-2xl border border-trait bg-white p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={LIBELLE}>
          Entreprise ou nom
          <input name="societe" required maxLength={200} defaultValue={profil?.societe ?? ""} className={CHAMP} />
        </label>
        <label className={LIBELLE}>
          Votre nom (facultatif)
          <input name="contact" maxLength={200} defaultValue={profil?.contact ?? ""} className={CHAMP} />
        </label>
        <label className={LIBELLE}>
          Téléphone
          <input name="telephone" type="tel" required maxLength={40} defaultValue={profil?.telephone ?? ""} className={CHAMP} />
        </label>
        {inscription ? (
          <label className={LIBELLE}>
            Mail
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={CHAMP} />
          </label>
        ) : (
          <div className={LIBELLE}>
            Mail
            <p className="mt-1 rounded-xl bg-fond px-3 py-2.5 text-[15px] font-normal text-slate-700">{profil.email ?? "—"}</p>
          </div>
        )}
        <label className={`${LIBELLE} sm:col-span-2`}>
          SIRET (facultatif, 14 chiffres)
          <input name="siret" inputMode="numeric" maxLength={20} defaultValue={profil?.siret ?? ""} className={CHAMP} />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">Vos métiers</legend>
        <p className="text-xs text-slate-600">Vous recevez les annonces des métiers cochés. « Multitechnique » les montre toutes.</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {METIERS_ARTISAN.map((m) => (
            <label key={m.cle} className="flex items-center gap-2 rounded-xl border border-trait px-3 py-2.5 text-[15px]">
              <input type="checkbox" name="metiers" value={m.cle} defaultChecked={profil?.metiers.includes(m.cle)} />
              {m.nom}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={LIBELLE}>
          Votre ville ou code postal
          <ChampVille className={CHAMP} initial={profil?.ville ?? ""} />
        </div>
        <label className={LIBELLE}>
          Vous vous déplacez jusqu&apos;à
          <select name="rayon" defaultValue={String(profil?.rayonKm ?? 30)} className={CHAMP}>
            {rayons.map((km) => (
              <option key={km} value={km}>{km} km</option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2 rounded-xl bg-brand/10 p-3">
        <label className="flex items-start gap-2 text-sm font-medium text-ink">
          <input name="alertes" type="checkbox" defaultChecked={profil ? profil.alertes : true} className="mt-1" />
          <span>Prévenez-moi aussi par mail quand une annonce paraît près de chez moi</span>
        </label>
        {inscription ? null : (
          <label className="flex items-start gap-2 text-sm font-medium text-ink">
            <input name="pause" type="checkbox" defaultChecked={profil.pause} className="mt-1" />
            <span>Mettre mes annonces en pause (je ne vois plus d&apos;annonces et ne reçois plus de mail)</span>
          </label>
        )}
      </div>

      {inscription ? (
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input name="accord" type="checkbox" required className="mt-1" />
          <span>
            Je rejoins le réseau d&apos;artisans de Tycoon et j&apos;accepte d&apos;être contacté pour des missions. Je pourrai m&apos;y opposer à tout
            moment.
          </span>
        </label>
      ) : null}

      {etat ? (
        <p role={etat.ok ? "status" : "alert"} className={`text-sm ${etat.ok ? "text-emerald-700" : "text-rose-700"}`}>
          {etat.message}
        </p>
      ) : null}
      <button type="submit" disabled={envoi} className="w-full rounded-xl bg-ink px-4 py-3 font-semibold text-white disabled:opacity-50 sm:w-auto">
        {envoi ? "Un instant…" : inscription ? "Créer mon profil" : "Enregistrer mon profil"}
      </button>
    </form>
  );
}

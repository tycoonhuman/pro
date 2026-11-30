"use client";

import { useActionState } from "react";

import type { EtatProfil } from "@/components/profil-artisan";

/** « Me connecter » : un mail, et le lien arrive dans la boîte. Pas de mot de passe. */
export function ConnexionArtisan({ action }: { action: (avant: EtatProfil, formData: FormData) => Promise<EtatProfil> }) {
  const [etat, envoyer, envoi] = useActionState(action, null);
  if (etat?.ok) {
    return (
      <div role="status" className="rounded-2xl border border-brand-line bg-brand-soft p-4">
        <p className="text-base font-semibold">Regardez votre boîte mail</p>
        <p className="mt-1 text-[15px] text-slate-800">{etat.message}</p>
        <p className="mt-2 text-sm text-slate-600">Pensez à regarder dans les courriers indésirables.</p>
      </div>
    );
  }
  return (
    <form action={envoyer} className="space-y-3 rounded-2xl border border-trait bg-white p-4">
      <label className="block text-sm font-medium">
        Votre adresse mail
        <input name="email" type="email" required autoComplete="email" maxLength={200} className="mt-1 w-full rounded-xl border border-trait px-3 py-2.5 text-[15px]" />
      </label>
      {etat ? <p role="alert" className="text-sm text-rose-700">{etat.message}</p> : null}
      <button type="submit" disabled={envoi} className="w-full rounded-xl bg-ink px-4 py-3 font-semibold text-white disabled:opacity-50">
        {envoi ? "Un instant…" : "Recevoir mon lien de connexion"}
      </button>
    </form>
  );
}

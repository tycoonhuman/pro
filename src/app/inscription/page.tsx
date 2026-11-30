import type { Metadata } from "next";
import Link from "next/link";

import { FormulaireProfil } from "@/components/profil-artisan";
import { ReglesTycoon } from "@/components/regles-tycoon";

import { inscrire } from "../espace/actions";

export const metadata: Metadata = { title: "Devenir partenaire" };

/** « Devenir partenaire » (D-163) : l'artisan crée son profil, puis reçoit son lien de connexion. */
export default function Inscription() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium text-brand-ink">Artisans et techniciens</p>
        <h1 className="text-2xl font-bold">Devenir partenaire de Tycoon</h1>
        <p className="mt-1 max-w-prose text-slate-700">
          Créez votre profil en deux minutes. Vous verrez les interventions de vos métiers près de chez vous et vous donnerez votre prix sur
          celles qui vous intéressent. Pas de mot de passe : vous recevez un lien de connexion par mail.
        </p>
      </div>
      <FormulaireProfil action={inscrire} />
      <p className="text-sm text-slate-600">
        Déjà inscrit ? <Link href="/connexion" className="font-medium underline">Me connecter</Link>
      </p>
      <ReglesTycoon />
    </div>
  );
}

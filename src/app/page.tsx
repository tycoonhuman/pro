import Link from "next/link";

import { sessionArtisan } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function Accueil() {
  const connecte = Boolean(await sessionArtisan());
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">L&apos;espace des artisans partenaires de Tycoon</h1>
      <p className="max-w-prose text-slate-700">
        Tycoon est une entreprise de maintenance multitechnique. Créez votre profil, indiquez vos métiers et votre secteur : vous voyez les
        interventions à pourvoir près de chez vous et vous donnez votre prix. NORMAN, notre assistant IA, répond à vos questions.
      </p>
      <div className="flex flex-wrap gap-3">
        {connecte ? (
          <Link href="/espace" className="rounded-xl bg-brand px-5 py-3 font-semibold text-ink">Ouvrir mon espace</Link>
        ) : (
          <>
            <Link href="/inscription" className="rounded-xl bg-brand px-5 py-3 font-semibold text-ink">Devenir partenaire</Link>
            <Link href="/connexion" className="rounded-xl border border-trait bg-white px-5 py-3 font-semibold">Me connecter</Link>
          </>
        )}
      </div>
      <ol className="max-w-prose list-decimal space-y-1.5 pl-5 text-[15px] text-slate-700">
        <li>Une annonce paraît pour votre métier, dans votre rayon.</li>
        <li>Vous l&apos;ouvrez, vous posez vos questions et vous donnez votre prix. Les autres artisans ne le voient pas.</li>
        <li>Tycoon retient un artisan : il reçoit son bon d&apos;intervention avec l&apos;adresse et le contact sur place.</li>
      </ol>
      <p className="max-w-prose text-slate-700">
        Pas d&apos;acompte : vous êtes payé de l&apos;instantané à 30 jours après l&apos;intervention, une fois
        les photos et le rapport transmis, le travail validé et contrôlé par Tycoon.
      </p>
    </div>
  );
}

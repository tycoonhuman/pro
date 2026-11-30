import type { Metadata } from "next";

import { entrer } from "../../espace/actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mon espace" };

/**
 * La page du lien reçu par mail. Un bouton plutôt qu'un effet à l'ouverture
 * (comme la désinscription, D-136) : le lien ne sert qu'une fois, et une
 * messagerie qui le prévisualise ne doit pas le consommer à la place de l'artisan.
 */
export default async function Lien({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-trait bg-white p-5">
      <h1 className="text-xl font-bold">Votre espace artisan Tycoon</h1>
      <p className="text-slate-700">Vous restez connecté 30 jours sur cet appareil.</p>
      <form action={entrer.bind(null, jeton)}>
        <button type="submit" className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-ink">
          Entrer dans mon espace
        </button>
      </form>
    </div>
  );
}

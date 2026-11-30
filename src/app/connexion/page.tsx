import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ConnexionArtisan } from "@/components/connexion-artisan";
import { sessionArtisan } from "@/lib/session";

import { demanderLien } from "../espace/actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Me connecter" };

export default async function Connexion({ searchParams }: { searchParams: Promise<{ lien?: string }> }) {
  if (await sessionArtisan()) redirect("/espace");
  const { lien } = await searchParams;
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Me connecter</h1>
      {lien === "perime" ? (
        <p role="alert" className="rounded-2xl border border-trait bg-white p-4 text-slate-700">
          Ce lien n&apos;est plus valable : il a déjà servi, ou il a expiré. Demandez-en un nouveau ci-dessous.
        </p>
      ) : null}
      <p className="text-slate-700">Indiquez votre adresse mail : vous recevez un lien qui ouvre votre espace. Pas de mot de passe.</p>
      <ConnexionArtisan action={demanderLien} />
      <p className="text-sm text-slate-600">
        Pas encore inscrit ? <Link href="/inscription" className="font-medium underline">Devenir partenaire</Link>
      </p>
    </div>
  );
}

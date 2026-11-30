import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { FormulaireProfil } from "@/components/profil-artisan";
import { lireEspace } from "@/lib/gmao";
import { sessionArtisan } from "@/lib/session";

import { enregistrerProfil } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mon profil" };

export default async function Profil() {
  const artisanId = await sessionArtisan();
  if (!artisanId) redirect("/connexion");
  const espace = await lireEspace(artisanId).catch(() => null);
  if (!espace) redirect("/espace");
  return (
    <div className="space-y-4">
      <div>
        <Link href="/espace" className="text-sm text-slate-600 underline">← Mon espace</Link>
        <h1 className="mt-1 text-2xl font-bold">Mon profil</h1>
        <p className="mt-1 text-slate-700">Vos métiers, votre ville et votre rayon décident des annonces que vous voyez.</p>
      </div>
      <FormulaireProfil action={enregistrerProfil} profil={espace.profil} />
    </div>
  );
}

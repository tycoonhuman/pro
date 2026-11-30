import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { prix, quand, STATUTS } from "@/lib/format";
import { lireEspace, type Annonce, type Espace } from "@/lib/gmao";
import { sessionArtisan } from "@/lib/session";

import { quitter, repondre } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mon espace" };

function CarteAnnonce({ annonce }: { annonce: Annonce }) {
  return (
    <li className="rounded-2xl border border-trait bg-white p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="rounded-full bg-ink px-2.5 py-1 text-white">{annonce.metier}</span>
        <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand-ink">à environ {annonce.km} km</span>
        <span className="text-slate-500">publiée le {quand(annonce.publieeLe)}</span>
      </div>
      <h3 className="mt-2 text-base font-semibold">{annonce.secteur}</h3>
      <p className="mt-1 line-clamp-4 whitespace-pre-wrap text-[15px] text-slate-700">{annonce.description}</p>
      {annonce.dateSouhaitee ? (
        <p className="mt-1 text-[15px] text-slate-700">
          <span className="font-medium">Date souhaitée :</span> {annonce.dateSouhaitee}
        </p>
      ) : null}
      <form action={repondre.bind(null, annonce.id)} className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-xl bg-brand px-4 py-2.5 font-semibold text-ink">
          Voir et donner mon prix
        </button>
        <span className="text-xs text-slate-500">
          {annonce.placesRestantes} place{annonce.placesRestantes > 1 ? "s" : ""} restante{annonce.placesRestantes > 1 ? "s" : ""}
        </span>
      </form>
    </li>
  );
}

function Annonces({ espace }: { espace: Espace }) {
  const { profil, annonces } = espace;
  if (profil.pause) {
    return (
      <p className="rounded-2xl border border-trait bg-white p-4 text-slate-700">
        Vos annonces sont en pause. <Link href="/espace/profil" className="font-medium underline">Les reprendre dans mon profil</Link>
      </p>
    );
  }
  if (!profil.ville) {
    return (
      <p className="rounded-2xl border border-brand-line bg-brand-soft p-4 text-slate-800">
        Indiquez votre ville et vos métiers pour voir les annonces près de chez vous.{" "}
        <Link href="/espace/profil" className="font-medium underline">Compléter mon profil</Link>
      </p>
    );
  }
  if (!annonces.length) {
    return (
      <p className="rounded-2xl border border-trait bg-white p-4 text-slate-700">
        Aucune annonce pour vos métiers à moins de {profil.rayonKm} km de {profil.ville} pour le moment. Les nouvelles annonces
        apparaîtront ici{profil.alertes ? ", et vous serez prévenu par mail" : ""}.
      </p>
    );
  }
  return (
    <ul className="space-y-3">
      {annonces.map((annonce) => (
        <CarteAnnonce key={annonce.id} annonce={annonce} />
      ))}
    </ul>
  );
}

/** « Mon espace » (D-163) : les annonces de ses métiers dans sa zone, puis ses réponses. */
export default async function EspaceArtisan({ searchParams }: { searchParams: Promise<{ annonce?: string }> }) {
  const artisanId = await sessionArtisan();
  if (!artisanId) redirect("/connexion");
  const { annonce } = await searchParams;

  let espace: Espace | null;
  try {
    espace = await lireEspace(artisanId);
  } catch {
    return (
      <div className="space-y-2">
        <h1 className="text-xl font-bold">Le service est indisponible</h1>
        <p className="text-slate-600">Réessayez dans un instant.</p>
      </div>
    );
  }
  if (!espace) {
    return (
      <div className="space-y-3">
        <h1 className="text-xl font-bold">Votre espace n&apos;est plus accessible</h1>
        <p className="text-slate-600">Écrivez à contact@tycoonapp.fr si vous pensez que c&apos;est une erreur.</p>
        <form action={quitter}>
          <button type="submit" className="rounded-xl border border-trait bg-white px-4 py-2.5 text-sm font-medium">Me déconnecter</button>
        </form>
      </div>
    );
  }

  const { profil, reponses } = espace;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-brand-ink">Mon espace artisan</p>
          <h1 className="truncate text-2xl font-bold">{profil.societe}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/espace/profil" className="rounded-xl border border-trait bg-white px-3 py-2 text-sm font-medium">Mon profil</Link>
          <form action={quitter}>
            <button type="submit" className="rounded-xl px-3 py-2 text-sm text-slate-600 underline">Me déconnecter</button>
          </form>
        </div>
      </div>

      {profil.aCompleter && profil.ville ? (
        <p className="rounded-2xl border border-brand-line bg-brand-soft p-4 text-slate-800">
          Choisissez vos métiers pour ne voir que les annonces qui vous concernent.{" "}
          <Link href="/espace/profil" className="font-medium underline">Compléter mon profil</Link>
        </p>
      ) : null}
      {annonce === "close" ? (
        <p role="alert" className="rounded-2xl border border-trait bg-white p-4 text-slate-700">
          Cette annonce est complète ou clôturée. Merci de votre intérêt.
        </p>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Annonces près de chez moi</h2>
        <Annonces espace={espace} />
        <p className="text-xs text-slate-500">
          L&apos;adresse et le contact sur place sont donnés à l&apos;artisan retenu. Votre prix n&apos;est vu que par Tycoon.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Mes réponses</h2>
        {reponses.length ? (
          <ul className="space-y-2">
            {reponses.map((reponse) => (
              <li key={reponse.token}>
                <Link href={`/offre/${encodeURIComponent(reponse.token)}`} className="block rounded-2xl border border-trait bg-white p-4">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">{reponse.secteur}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${reponse.statut === "acceptee" ? "bg-ink text-white" : "bg-fond text-slate-700"}`}>
                      {reponse.statut === "envoyee" ? "Prix à donner" : STATUTS[reponse.statut]}
                    </span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[15px] text-slate-700">{reponse.description}</span>
                  <span className="mt-1 block text-sm text-slate-500">
                    {reponse.prixCentimes !== null ? `Votre prix : ${prix(reponse.prixCentimes)} HT · ` : ""}
                    ouverte le {quand(reponse.envoyeeLe)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-trait bg-white p-4 text-slate-700">
            Vous n&apos;avez pas encore répondu à une annonce.
          </p>
        )}
      </section>
    </div>
  );
}

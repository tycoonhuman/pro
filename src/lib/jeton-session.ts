import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * La valeur du cookie de l'espace artisan : `identifiant.fin.signature`.
 * Fonctions pures, sans cookie ni horloge cachée, pour être testées. La
 * signature porte un préfixe propre : un cookie de l'espace Tycoon, signé avec
 * le même secret, ne vaut jamais session d'artisan, et inversement.
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function signer(valeur: string, secret: string): string {
  return createHmac("sha256", `artisan:${secret}`).update(valeur).digest("base64url");
}

function egal(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function scellerArtisan(artisanId: string, finS: number, secret: string): string {
  const corps = `${artisanId}.${finS}`;
  return `${corps}.${signer(corps, secret)}`;
}

/** L'identifiant de l'artisan, ou `null` si le cookie est faux, modifié ou périmé. */
export function lireArtisan(valeur: string | undefined, secret: string | undefined, maintenantS: number): string | null {
  if (!valeur || !secret) return null;
  const [artisanId, fin, signature, ...reste] = valeur.split(".");
  if (!artisanId || !fin || !signature || reste.length) return null;
  if (!UUID.test(artisanId) || !/^\d+$/.test(fin)) return null;
  if (!egal(signature, signer(`${artisanId}.${fin}`, secret))) return null;
  return Number(fin) > maintenantS ? artisanId : null;
}

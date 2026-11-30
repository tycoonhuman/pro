import { describe, expect, it } from "vitest";

import { lireArtisan, scellerArtisan } from "../jeton-session";

const ID = "3f2b8c1e-9a4d-4e7b-8c21-0a1b2c3d4e5f";
const AUTRE = "3f2b8c1e-9a4d-4e7b-8c21-0a1b2c3d4e60";
const SECRET = "un-secret-de-test-assez-long";

describe("session de l'espace artisan", () => {
  it("rend l'artisan d'un cookie valide", () => {
    expect(lireArtisan(scellerArtisan(ID, 2000, SECRET), SECRET, 1000)).toBe(ID);
  });

  it("refuse un cookie périmé", () => {
    expect(lireArtisan(scellerArtisan(ID, 2000, SECRET), SECRET, 2000)).toBeNull();
  });

  it("refuse un identifiant ou une date modifiés", () => {
    const [, fin, signature] = scellerArtisan(ID, 2000, SECRET).split(".");
    expect(lireArtisan(`${AUTRE}.${fin}.${signature}`, SECRET, 1000)).toBeNull();
    expect(lireArtisan(`${ID}.9999999999.${signature}`, SECRET, 1000)).toBeNull();
  });

  it("refuse un cookie signé avec un autre secret, vide ou mal formé", () => {
    expect(lireArtisan(scellerArtisan(ID, 2000, "autre-secret"), SECRET, 1000)).toBeNull();
    expect(lireArtisan(undefined, SECRET, 1000)).toBeNull();
    expect(lireArtisan(scellerArtisan(ID, 2000, SECRET), undefined, 1000)).toBeNull();
    expect(lireArtisan("n'importe.quoi", SECRET, 1000)).toBeNull();
    expect(lireArtisan(`${scellerArtisan(ID, 2000, SECRET)}.suite`, SECRET, 1000)).toBeNull();
  });
});

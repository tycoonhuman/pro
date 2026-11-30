/** Les douze métiers de Tycoon, ceux de tycoonapp.fr. */
export const METIERS = [
  "Plomberie",
  "Électricité",
  "Climatisation",
  "Serrurerie",
  "Menuiserie",
  "Peinture",
  "Maçonnerie",
  "Vitrerie",
  "Carrelage",
  "Plâtrerie",
  "Nettoyage",
  "Multitechnique",
] as const;

/**
 * Les mêmes, avec la clé que la GMAO range dans le profil d'un artisan
 * (`metiers-artisan.ts` côté GMAO). Un artisan en coche plusieurs.
 */
export const METIERS_ARTISAN = [
  { cle: "plomberie", nom: "Plomberie" },
  { cle: "electricite", nom: "Électricité" },
  { cle: "climatisation", nom: "Climatisation" },
  { cle: "serrurerie", nom: "Serrurerie" },
  { cle: "menuiserie", nom: "Menuiserie" },
  { cle: "peinture", nom: "Peinture" },
  { cle: "maconnerie", nom: "Maçonnerie" },
  { cle: "vitrerie", nom: "Vitrerie" },
  { cle: "carrelage", nom: "Carrelage" },
  { cle: "platrerie", nom: "Plâtrerie" },
  { cle: "nettoyage", nom: "Nettoyage" },
  { cle: "multitechnique", nom: "Multitechnique" },
] as const;

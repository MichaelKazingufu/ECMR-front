export const PRIMARY = ["a-propos", "programme", "histoires", "actualites", "ressources", "transparence"] as const;
export const MORE = ["aide", "direct", "rapports", "petitions", "partenaires", "equipe", "campagnes", "galerie", "presse", "faq", "contact"] as const;
export const FOOTER_GROUPS: { title: string; keys: string[] }[] = [
  { title: "programme", keys: ["a-propos", "programme", "equipe", "partenaires", "transparence"] },
  { title: "inform", keys: ["histoires", "actualites", "ressources", "galerie", "presse", "campagnes", "rapports", "faq"] },
  { title: "act", keys: ["aide", "direct", "petitions", "soutenir", "soutenir/don", "soutenir/partenariat", "soutenir/parrainage", "newsletter"] },
  { title: "legal", keys: ["contact", "mentions-legales", "conditions", "confidentialite", "plan-du-site"] },
];
export const AXES = ["urgence", "relevement", "protection", "capacites", "viabilite", "plaidoyer"] as const;

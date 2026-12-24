/**
 * Images fictives : chaque image est désignée par un nom (ex. "story-1").
 * Pour remplacer une image : déposez votre fichier dans public/images/
 * (ex. story-1.jpg) puis ajoutez ici : "story-1": "/images/story-1.jpg"
 */
const overrides: Record<string, string> = {};

export const img = (name: string) => overrides[name] ?? `/images/${name}.svg`;

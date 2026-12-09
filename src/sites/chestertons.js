import { apimo } from './apimo.js';
// Chestertons French Riviera — Nice — chestertonsnice.com (Apimo)
// Agence nicoise tres presente sur Vence, La Colle, Tourrettes : seuls les biens
// de nos communes sont gardes. Fiche : /fr/propriete/vente+maison+la-colle-sur-loup+<titre>+<id>
export default apimo('Chestertons', 'chestertonsnice.com', { indexPaths: ['/fr/ventes', '/fr/recherche', '/fr/'] });

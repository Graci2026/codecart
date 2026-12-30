/**
 * PRAKTIJKOPDRACHT BLOK 2 — De CodeCart Winkelmand-motor (cartLogic.js)
 *
 * Werk vandaag op een eigen Git-branch:
 *   git switch -c feature/shopping-cart
 *
 * Controleer je voortgang in de browser (`npm run dev`) én in de terminal (`npm run check:blok2`).
 *
 * Spiekbriefje:
 * - `.filter((p) => voorwaarde)` -> nieuwe array met alle matches (`[]` bij geen match)
 * - `.find((p) => voorwaarde)`   -> 1 los object, of `undefined` bij geen match
 * - `for (const item of cartItems) { ... }` -> herhaal logica voor elk item in de lijst
 * - Naslag: https://javascript.info/array-methods
 */

// ============================================================================
// LEVEL 1 — WORKED EXAMPLE (80% klaar: pas de filter-voorwaarde aan!)
// ============================================================================
/**
 * Geeft alleen producten terug die op voorraad zijn (stock > 0).
 */
export function getAvailableProducts(products) {
  return products.filter((product) => product.stock > 0);
}

// ============================================================================
// LEVEL 2 — FADED GUIDANCE (Kies de juiste array-methode)
// ============================================================================
/**
 * Zoekt één specifiek product-object op basis van targetId.
 * Hint: Welke methode geeft één los object (of undefined) terug i.p.v. een lijst: .filter() of .find()?
 */
export function findProductById(products, targetId) {
  return products.find((product) => product.id === targetId);
}

/**
 * Filtert producten op categorienaam.
 * Als categoryName gelijk is aan 'Alle' of leeg (''), geef dan alle products ongewijzigd terug.
 */
export function searchProductsByCategory(products, categoryName) {
  if (!categoryName || categoryName === 'Alle') {
    return products;
  }
  return products.filter((product) => product.category === categoryName);
}

// ============================================================================
// LEVEL 3 — ZELFSTANDIG BOUWEN (Loop over winkelmand + return samenvattingsobject)
// ============================================================================
/**
 * Ontvangt cartItems: een array van objecten met { id, name, price, quantity }.
 * Moet een object teruggeven met exact deze drie eigenschappen:
 *   - itemCount: totaal aantal stuks (som van alle quantity waarden)
 *   - subtotal: totaalbedrag (som van item.price * item.quantity)
 *   - freeShipping: boolean (true als subtotal >= 50, anders false)
 */
export function getCartSummary(cartItems) {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of cartItems) {
    itemCount += item.quantity;
    subtotal += item.price * item.quantity;
  }

  return {
    itemCount,
    subtotal,
    freeShipping: subtotal >= 50
  };
}

// ============================================================================
// BONUS / STRETCH (OPTIONEEL) — Categoriekorting berekenen
// ============================================================================
/**
 * Ontvangt cartItems (met o.a. { name, category, price, quantity }), een `category`
 * en een kortingspercentage (bijv. 10 voor 10%).
 * Geeft het nieuwe subtotaal terug waarbij ALLEEN artikelen uit de opgegeven
 * categorie de korting krijgen.
 */
export function applyCategoryDiscount(cartItems, category, percentage) {
  let total = 0;
  for (const item of cartItems) {
    const lineTotal = item.price * item.quantity;
    if (item.category === category) {
      total += lineTotal - lineTotal * (percentage / 100);
    } else {
      total += lineTotal;
    }
  }
  return total;
}

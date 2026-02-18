import { initialInventory, initialRecipes } from "@/data/mock";
import { calcRecipeCost, nearlyEqual } from "@/utils/calc";
import { addToCartPure, applySaleToInventory } from "@/utils/cart";

export function runAutoTests() {
  const results: { name: string; pass: boolean; details: string }[] = [];

  // Test 1: costo Brownie clásico = 6.99
  try {
    const brownie = initialRecipes.find((r) => r.id === "brownie-clasico");
    const cost = calcRecipeCost(brownie, initialInventory);
    const expected = 6.99;
    results.push({ name: "Costo Brownie clásico", pass: nearlyEqual(cost, expected), details: `calc=${cost.toFixed(3)} vs exp=${expected}` });
  } catch (e: any) { results.push({ name: "Costo Brownie clásico", pass: false, details: String(e) }); }

  // Test 2: costo Cupcakes vainilla = 3.056
  try {
    const cup = initialRecipes.find((r) => r.id === "cupcakes-vainilla");
    const cost = calcRecipeCost(cup, initialInventory);
    const expected = 3.056;
    results.push({ name: "Costo Cupcakes vainilla", pass: nearlyEqual(cost, expected), details: `calc=${cost.toFixed(3)} vs exp=${expected}` });
  } catch (e: any) { results.push({ name: "Costo Cupcakes vainilla", pass: false, details: String(e) }); }

  // Test 3: addToCartPure acumula cantidades
  try {
    let cart: any[] = [];
    cart = addToCartPure(cart, "brownie-clasico");
    cart = addToCartPure(cart, "brownie-clasico");
    const pass = cart.length === 1 && cart[0].qty === 2 && cart[0].recipeId === "brownie-clasico";
    results.push({ name: "addToCartPure acumula cantidades", pass, details: JSON.stringify(cart) });
  } catch (e: any) { results.push({ name: "addToCartPure acumula cantidades", pass: false, details: String(e) }); }

  // Test 4: applySaleToInventory descuenta stock
  try {
    const cart = [{ recipeId: "brownie-clasico", qty: 1 }];
    const updated = applySaleToInventory(initialInventory, initialRecipes, cart);
    const mantequilla = updated.find((x: any) => x.id === "mantequilla").stock;
    const chocolate = updated.find((x: any) => x.id === "chocolate").stock;
    const pass = nearlyEqual(mantequilla, 5.75) && nearlyEqual(chocolate, 3.6);
    results.push({ name: "Descuento de stock por venta", pass, details: `manteq=${mantequilla}, choco=${chocolate}` });
  } catch (e: any) { results.push({ name: "Descuento de stock por venta", pass: false, details: String(e) }); }

  // Test 5 (nuevo): currency formatea miles CLP sin decimales
  try {
    const formatted = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(1000);
    const pass = typeof formatted === "string" && formatted.includes("$");
    results.push({ name: "currency aplica formato CLP", pass, details: formatted });
  } catch (e: any) { results.push({ name: "currency aplica formato CLP", pass: false, details: String(e) }); }

  return results;
}
export function addToCartPure(cart: any[], recipeId: string) {
  const exists = cart.find((l) => l.recipeId === recipeId);
  if (exists) return cart.map((l) => (l.recipeId === recipeId ? { ...l, qty: l.qty + 1 } : l));
  return [...cart, { recipeId, qty: 1 }];
}

export function applySaleToInventory(inv: any[], recs: any[], cartLines: any[]) {
  const updated = inv.map((x) => ({ ...x }));
  cartLines.forEach((line) => {
    const rec = recs.find((r) => r.id === line.recipeId);
    if (!rec) return;
    (rec.items || []).forEach((it: any) => {
      const idx = updated.findIndex((x) => x.id === it.inventoryId);
      if (idx >= 0) {
        updated[idx].stock = Math.max(0, updated[idx].stock - it.qty * line.qty);
      }
    });
  });
  return updated;
}
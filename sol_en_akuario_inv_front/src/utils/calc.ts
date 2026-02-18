export function currency(n: number) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n * 1000);
}

export function calcRecipeCost(recipe: any, inventory: any[]) {
  const cost = (recipe?.items || []).reduce((acc: number, it: any) => {
    const inv = inventory.find((i) => i.id === it.inventoryId);
    if (!inv) return acc;
    return acc + inv.cost * it.qty;
  }, 0);
  return cost; // en miles CLP para el render con currency()
}

export function nearlyEqual(a: number, b: number, eps = 1e-6) { return Math.abs(a - b) <= eps; }
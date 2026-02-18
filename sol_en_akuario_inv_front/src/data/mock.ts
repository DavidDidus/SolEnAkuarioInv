export const initialInventory = [
  { id: "1", name: "Harina", unit: "kg", stock: 10, min: 2, cost: 20, category: "Granos", max: 100 },
  { id: "2", name: "Azúcar", unit: "kg", stock: 8, min: 2, cost: 15, category: "Endulzantes", max: 50 },
  { id: "3", name: "Huevos", unit: "unidad", stock: 30, min: 10, cost: 2, category: "Proteína", max: 200 },
];
export const initialRecipes = [
  {
    id: "pastel-chocolate",
    name: "Pastel de Chocolate",
    yieldUnits: 12,
    pricePerUnit: 35,
    steps: "1. Precalentar horno a 180°C\n2. Mezclar ingredientes secos\n3. Agregar ingredientes húmedos\n4. Hornear por 30-35 minutos",
    items: [
      { inventoryId: "1", qty: 0.5 },
      { inventoryId: "2", qty: 0.3 },
      { inventoryId: "3", qty: 6 },
    ]
  },
  {
    id: "galletas-avena",
    name: "Galletas de Avena",
    yieldUnits: 24,
    pricePerUnit: 15,
    steps: "1. Precalentar horno a 175°C\n2. Mezclar avena, azúcar y harina\n3. Agregar mantequilla y huevo\n4. Formar galletas y hornear por 12-15 minutos",
    items: [
      { inventoryId: "1", qty: 0.4 },
      { inventoryId: "2", qty: 0.2 },
      { inventoryId: "3", qty: 2 },
    ]
  }
    
];

export const weeklyData = [
  { day: "Lun", sales: 68 },
  { day: "Mar", sales: 74 },
  { day: "Mié", sales: 52 },
  { day: "Jue", sales: 81 },
  { day: "Vie", sales: 110 },
  { day: "Sáb", sales: 140 },
  { day: "Dom", sales: 95 },
];



export type Ingredient = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  min: number;
  cost: number;
  category: string;
  isNew?: boolean;
};

export type IngredientWithoutId = Omit<Ingredient, "id">;
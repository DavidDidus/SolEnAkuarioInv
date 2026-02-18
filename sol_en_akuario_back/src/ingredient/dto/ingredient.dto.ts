
export class CreateIngredientDto {  
  name: string;
  unit: string;
  stock: number;
  min: number;
  cost: number;
  category: string;
};
export class IngredientRecipeDto {
  inventoryId: string;
  qty: number;
}
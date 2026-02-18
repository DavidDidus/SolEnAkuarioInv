import { IngredientRecipeDto } from "src/ingredient/dto/ingredient.dto";

export class CreateRecipeDto {
    id: string;
    name: string;
    yieldUnits: number;
    pricePerUnit: number;
    steps: string;
    items: Array<IngredientRecipeDto>;
}
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, AlertCircle, Trash2, Edit } from "lucide-react";
import { currency } from "@/utils/calc";
import type { Ingredient } from "@/data/mock";

interface RecipeCardProps {
  r: any;
  inventory: Ingredient[];
  onAddToCart: (recipeId: string) => void;
  onEdit?: (recipe: any) => void;
  onDelete?: (recipeId: string) => void;
}

export default function RecipeCard({ r, inventory, onAddToCart, onEdit, onDelete }: RecipeCardProps) {
  // Estado para el rendimiento ajustado
  const [desiredYield, setDesiredYield] = useState(r.yieldUnits || 1);
  const [inputValue, setInputValue] = useState(String(r.yieldUnits || 1));

  // Validación: Si no hay receta, no renderizar nada
  if (!r || !r.id) {
    return null;
  }

  // Asegurar que items sea un array
  const items = Array.isArray(r.items) ? r.items : [];
  
  // Calcular el factor de escala
  const originalYield = r.yieldUnits || 1;
  const scaleFactor = desiredYield / originalYield;

  // Ajustar cantidades según el factor de escala
  const scaledItems = items.map((item: any) => ({
    ...item,
    qty: item.qty * scaleFactor
  }));

  const canMake = scaledItems.every((item: any) => {
    const ing = inventory.find((i: any) => i.id === item.inventoryId);
    return ing && ing.stock >= item.qty;
  });

  const totalCost = scaledItems.reduce((acc: number, item: any) => {
    const ing = inventory.find((i: any) => i.id === item.inventoryId);
    return acc + (ing ? ing.cost * item.qty : 0);
  }, 0);

  const costPerUnit = desiredYield > 0 ? totalCost / desiredYield : 0;
  const pricePerUnit = r.pricePerUnit || 0;
  const profit = pricePerUnit - costPerUnit;
  const profitMargin = pricePerUnit > 0 ? (profit / pricePerUnit) * 100 : 0;

  const handleYieldChange = (value: string) => {
    setInputValue(value);
    const numValue = parseInt(value);
    if (!isNaN(numValue) && numValue > 0 && numValue <= 1000) {
      setDesiredYield(numValue);
    }
  };

  const handleBlur = () => {
    const numValue = parseInt(inputValue);
    if (isNaN(numValue) || numValue <= 0) {
      // Si el valor es inválido o 0, resetear al original
      setDesiredYield(originalYield);
      setInputValue(String(originalYield));
    } else if (numValue > 1000) {
      // Si excede el máximo, ajustar a 1000
      setDesiredYield(1000);
      setInputValue("1000");
    } else {
      // Asegurar que el input refleje el valor válido
      setInputValue(String(numValue));
    }
  };

  const handleReset = () => {
    setDesiredYield(originalYield);
    setInputValue(String(originalYield));
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center gap-2">
              {r.name || "Sin nombre"}
              {!canMake && items.length > 0 && (
                <Badge variant="destructive" className="text-xs">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Sin stock
                </Badge>
              )}
            </CardTitle>
            
            {/* Ajuste de rendimiento */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm text-muted-foreground">Rendimiento:</span>
              <Input
              type="number"
              min="1"
              max="1000"
              value={inputValue}
              onChange={(e) => handleYieldChange(e.target.value)}
              onBlur={handleBlur}
              className="h-7 w-20 text-sm border-none shadow-none focus:ring-0 focus:border-none"
              />
              <span className="text-sm text-muted-foreground">unidades</span>
              {desiredYield !== originalYield && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={handleReset}
                >
                  Resetear ({originalYield})
                </Button>
              )}
            </div>

            {desiredYield !== originalYield && (
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                Escala: {(scaleFactor * 100).toFixed(0)}% de la receta original
              </p>
            )}
          </div>
          <div className="flex gap-1">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onEdit(r)}
                title="Editar receta"
              >
                <Edit className="w-4 h-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-red-600 hover:text-red-700"
                onClick={() => onDelete(r)}
                title="Eliminar receta"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Ingredientes */}
        {items.length > 0 ? (
          <div>
            <h4 className="text-sm font-semibold mb-2">Ingredientes:</h4>
            <div className="space-y-1">
              {scaledItems.map((item: any, idx: number) => {
                const ing = inventory.find((i: any) => i.id === item.inventoryId);
                const hasStock = ing && ing.stock >= item.qty;
                const originalQty = items[idx].qty;
                
                return (
                  <div
                    key={idx}
                    className={`text-sm flex justify-between items-center py-1 px-2 rounded ${
                      !hasStock ? "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400" : ""
                    }`}
                  >
                    <span>
                      {ing?.name || "Desconocido"} 
                      <span className="text-muted-foreground ml-1">
                        ({item.qty.toFixed(2)} {ing?.unit || "und"})
                        {desiredYield !== originalYield && (
                          <span className="text-xs ml-1">
                            (orig: {originalQty})
                          </span>
                        )}
                      </span>
                    </span>
                    <div className="flex items-center gap-2">
                      {ing && (
                        <span className="text-xs text-muted-foreground">
                          Stock: {ing.stock.toFixed(2)}
                        </span>
                      )}
                      {!hasStock && (
                        <Badge variant="outline" className="text-xs">
                          Falta
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground text-center py-4 bg-secondary/50 rounded">
            No hay ingredientes agregados
          </div>
        )}

        {/* Costos y Precio */}
        <div className="space-y-2 pt-2 border-t">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Costo total:</span>
            <span className="font-medium">{currency(totalCost)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Costo por unidad:</span>
            <span className="font-medium">{currency(costPerUnit)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Precio de venta:</span>
            <span className="font-semibold text-lg">{currency(pricePerUnit)}</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t">
            <span className="text-muted-foreground">Ganancia por unidad:</span>
            <span className={`font-semibold ${profit > 0 ? "text-green-600" : "text-red-600"}`}>
              {currency(profit)} ({profitMargin.toFixed(1)}%)
            </span>
          </div>
          {desiredYield !== originalYield && (
            <div className="flex justify-between text-sm pt-2 border-t bg-blue-50 dark:bg-blue-950/20 -mx-2 px-2 py-2 rounded">
              <span className="font-semibold">Total para {desiredYield} unidades:</span>
              <span className="font-bold">{currency(totalCost)}</span>
            </div>
          )}
        </div>

        {/* Pasos */}
        {r.steps && (
          <div className="pt-2 border-t">
            <h4 className="text-sm font-semibold mb-2">Preparación:</h4>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {r.steps}
            </p>
          </div>
        )}

        {/* Botón de agregar al carrito */}
        <Button
          onClick={() => onAddToCart(r.id)}
          disabled={!canMake || items.length === 0}
          className="w-full"
          variant={canMake && items.length > 0 ? "default" : "secondary"}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {items.length === 0 ? "Sin ingredientes" : canMake ? "Agregar al carrito" : "Sin stock suficiente"}
        </Button>
      </CardContent>
    </Card>
  );
}
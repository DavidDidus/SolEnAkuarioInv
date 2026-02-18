import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, Save } from "lucide-react";
import type { Ingredient } from "@/data/mock";

interface RecipeFormProps {
  draft: any;
  setDraft: (draft: any) => void;
  inventory: Ingredient[];
  onSave: () => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

export default function RecipeForm({ draft, setDraft, inventory, onSave, onCancel, isEditing = false }: RecipeFormProps) {
  const addItem = () => {
    if (!draft.items) draft.items = [];
    setDraft({ ...draft, items: [...draft.items, { inventoryId: "", qty: 0 }] });
  };

  const removeItem = (index: number) => {
    const updated = [...draft.items];
    updated.splice(index, 1);
    setDraft({ ...draft, items: updated });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...draft.items];
    updated[index] = { ...updated[index], [field]: value };
    setDraft({ ...draft, items: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name || !draft.yieldUnits || draft.items.length === 0) {
      alert("Por favor completa todos los campos requeridos");
      return;
    }
    onSave();
  };

  return (
    <Card className="shadow-sm sticky top-4">
      <CardHeader>
        <CardTitle className="text-lg">
          {isEditing ? "Editar Receta" : "Nueva Receta"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div className="space-y-2">
            <Label htmlFor="recipe-name">Nombre de la receta *</Label>
            <Input
              id="recipe-name"
              placeholder="Ej: Pastel de chocolate"
              value={draft.name || ""}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              required
            />
          </div>

          {/* Rendimiento */}
          <div className="space-y-2">
            <Label htmlFor="recipe-yield">Rendimiento (unidades) *</Label>
            <Input
              id="recipe-yield"
              type="number"
              min="1"
              placeholder="12"
              value={draft.yieldUnits || ""}
              onChange={(e) => setDraft({ ...draft, yieldUnits: parseInt(e.target.value) || 0 })}
              required
            />
          </div>

          {/* Precio por unidad */}
          <div className="space-y-2">
            <Label htmlFor="recipe-price">Precio por unidad ($) *</Label>
            <Input
              id="recipe-price"
              type="number"
              step="0.01"
              min="0"
              placeholder="25.00"
              value={draft.pricePerUnit || ""}
              onChange={(e) => setDraft({ ...draft, pricePerUnit: parseFloat(e.target.value) || 0 })}
              required
            />
          </div>

          {/* Ingredientes */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Ingredientes *</Label>
              <Button type="button" size="sm" variant="outline" onClick={addItem}>
                <Plus className="w-4 h-4 mr-1" />
                Agregar
              </Button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {(draft.items || []).map((item: any, idx: number) => (
                <div key={idx} className="flex gap-2 items-start p-2 bg-secondary/50 rounded-lg">
                  <div className="flex-1 space-y-2">
                    <Select
                      value={item.inventoryId}
                      onValueChange={(value) => updateItem(idx, "inventoryId", value)}
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Seleccionar insumo" />
                      </SelectTrigger>
                      <SelectContent>
                        {inventory.map((ing: Ingredient) => (
                          <SelectItem key={ing.id} value={String(ing.id)}>
                            {ing.name} ({ing.stock} {ing.unit} disponibles)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Cantidad"
                      value={item.qty || ""}
                      onChange={(e) => updateItem(idx, "qty", parseFloat(e.target.value) || 0)}
                      className="h-9"
                    />
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-red-600"
                    onClick={() => removeItem(idx)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            {draft.items?.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No hay ingredientes agregados
              </p>
            )}
          </div>

          {/* Pasos de preparación */}
          <div className="space-y-2">
            <Label htmlFor="recipe-steps">Pasos de preparación</Label>
            <Textarea
              id="recipe-steps"
              placeholder="Describe los pasos para preparar esta receta..."
              value={draft.steps || ""}
              onChange={(e) => setDraft({ ...draft, steps: e.target.value })}
              rows={4}
            />
          </div>

          {/* Botones */}
          <div className="flex gap-2 pt-2">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
                Cancelar
              </Button>
            )}
            <Button type="submit" className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              {isEditing ? "Actualizar" : "Guardar"} Receta
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
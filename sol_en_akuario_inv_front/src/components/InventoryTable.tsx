import React, { useState, useEffect } from "react";
import { Ingredient, IngredientWithoutId } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Edit, Check, X } from "lucide-react";
import { currency } from "@/utils/calc";
import axios from "axios";
import AlertsPanel from "@/components/AlertsPanel";

interface InventoryTableProps {
  inventory: Ingredient[];
  setInventory: React.Dispatch<React.SetStateAction<Ingredient[]>>;
  filteredInventory: Ingredient[];
  lowStock: Ingredient[];
  updateInventoryItem: (updated: Ingredient) => void;
}

export default function InventoryTable({ 
  inventory, 
  setInventory,
  filteredInventory, 
  lowStock, 
  updateInventoryItem 
}: InventoryTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Ingredient | null>(null);

  

  const handleEdit = (ingredient: Ingredient) => {
    setEditingId(ingredient.id);
    setEditForm({ ...ingredient });
    try {
      axios.put(`http://localhost:3000/ingredient/${ingredient.id}`, ingredient);
    } catch (error) {
      console.error("Error al iniciar edición del insumo:", error);
    } 
  };

  const handleAddNew = () => {
    // Datos por defecto del nuevo insumo, marcado como nuevo
    const newItem: Ingredient = {
      id: Math.random().toString(36).substr(2, 9), // ID temporal único
      name: "Nuevo insumo",
      category: "otros",
      unit: "unidades",
      stock: 0,
      min: 0,
      cost: 0,
      isNew: true, // Propiedad para identificar como nuevo
    };

    // Añade localmente y activa edición inmediatamente
    updateInventoryItem(newItem);
    setEditingId(newItem.id);
    setEditForm(newItem);
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(`¿Estás seguro de que deseas eliminar este insumo?`);
    if (!confirmed) return;

    try {
      await axios.delete(`http://localhost:3000/ingredient/${id}`);
      setInventory((prev) => prev.filter((i) => i.id !== id));
    } catch (error) {
      console.error("Error al eliminar el insumo:", error);
      alert("No se pudo eliminar el insumo. Verifica el servidor.");
    }
  };

  const handleSave = async () => {
    if (!editForm) return;

    try {
      let response;
      if (editForm.isNew) {
        let newIngredient = {
          name: editForm.name,
          unit: editForm.unit,
          stock: editForm.stock,
          min: editForm.min,
          cost: editForm.cost,
          category: editForm.category,
        };
        // Crear en backend
        response = await axios.post("http://localhost:3000/ingredient", newIngredient);
        // Remover la marca de nuevo y actualizar con datos del backend
        const createdItem = { ...response.data, isNew: undefined };
        updateInventoryItem(createdItem);
      } else {
        // Actualizar en backend (PUT asumiendo endpoint /ingredient/:id)
        response = await axios.put(`http://localhost:3000/ingredient/${editForm.id}`, editForm);
        updateInventoryItem(response.data);
      }

      setEditingId(null);
      setEditForm(null);
    } catch (error) {
      console.error("Error al guardar el insumo:", error);
      alert("No se pudo guardar el insumo. Verifica el servidor.");
      // No limpiar edición para permitir reintentar
    }
    updateInventoryItem(editForm);
  };

  const handleCancel = () => {
    if (editingId && editForm?.name === "Nuevo insumo" && editForm?.stock === 0) {
    }
    setEditingId(null);
    setEditForm(null);
  };

  const handleChange = (field: keyof Ingredient, value: any) => {
    if (editForm) {
      setEditForm({ ...editForm, [field]: value });
    }
  };

  useEffect(() => {
    if (filteredInventory.length > 0) {
      const firstItem = filteredInventory[0];
      if (firstItem.name === "Nuevo insumo" && firstItem.stock === 0 && !editingId) {
        handleEdit(firstItem);
      }
    }
  }, [filteredInventory]);

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card className="md:col-span-2 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Insumos</CardTitle>
          <Button onClick={handleAddNew}>
            <Plus className="w-4 h-4 mr-2"/>
            Agregar insumo
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Unidad</TableHead>
                <TableHead>Stock</TableHead>
                {editingId && <TableHead>Mínimo</TableHead>}
                <TableHead>Costo</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((i: Ingredient) => {
                const isEditing = editingId === i.id;
                const currentData = isEditing ? editForm! : i;

                return (
                  <TableRow key={i.id} className={isEditing ? "bg-blue-50 dark:bg-blue-950" : "hover:bg-neutral-50 dark:hover:bg-neutral-800/50"}>
                    {/* Nombre */}
                    <TableCell className="font-medium">
                      {isEditing ? (
                        <Input
                          value={currentData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className="h-auto py-0 px-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 font-medium"
                          autoFocus
                        />
                      ) : (
                        <div className="flex items-center gap-2">
                          {i.stock <= i.min && <Badge variant="destructive">Bajo</Badge>}
                          {i.name}
                        </div>
                      )}
                    </TableCell>

                    {/* Categoría */}
                    <TableCell>
                      {isEditing ? (
                        <Select 
                          value={currentData.category} 
                          onValueChange={(value) => handleChange("category", value)}
                        >
                          <SelectTrigger className="h-auto py-0 px-0 border-0 focus:ring-0 focus:ring-offset-0 [&>span]:text-xs [&>span]:px-2 [&>span]:py-1 [&>span]:bg-secondary [&>span]:border [&>span]:rounded-md">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white dark:bg-gray-800">
                            <SelectItem value="lácteos">Lácteos</SelectItem>
                            <SelectItem value="frutas">Frutas</SelectItem>
                            <SelectItem value="verduras">Verduras</SelectItem>
                            <SelectItem value="granos">Granos</SelectItem>
                            <SelectItem value="bebidas">Bebidas</SelectItem>
                            <SelectItem value="condimentos">Condimentos</SelectItem>
                            <SelectItem value="panadería">Panadería</SelectItem>
                            <SelectItem value="otros">Otros</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge variant="outline">{i.category}</Badge>
                      )}
                    </TableCell>

                    {/* Unidad */}
                    <TableCell>
                      {isEditing ? (
                        <Select 
                          value={currentData.unit} 
                          onValueChange={(value) => handleChange("unit", value)}
                        >
                          <SelectTrigger className="h-auto w-auto py-0 px-0 border-0 focus:ring-0 focus:ring-offset-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white dark:bg-gray-800">
                            <SelectItem value="kg">kg</SelectItem>
                            <SelectItem value="g">g</SelectItem>
                            <SelectItem value="L">L</SelectItem>
                            <SelectItem value="mL">mL</SelectItem>
                            <SelectItem value="unidades">und</SelectItem>
                            <SelectItem value="piezas">pza</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        i.unit
                      )}
                    </TableCell>

                    {/* Stock */}
                    <TableCell>
                      {isEditing ? (
                        <Input
                          type="number"
                          step="0.01"
                          value={currentData.stock}
                          onChange={(e) => handleChange("stock", parseFloat(e.target.value) || 0)}
                          className="h-auto w-16 py-0 px-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      ) : (
                        i.stock
                      )}
                    </TableCell>

                    {/* Mínimo */}
                    {editingId && (  // Muestra la celda para todos cuando hay edición
                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            step="0.01"
                            value={currentData.min}
                            onChange={(e) => handleChange("min", parseFloat(e.target.value) || 0)}
                            className="h-auto w-16 py-0 px-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                        ) : (
                          i.min  // Muestra el valor mínimo para items no editados
                        )}
                      </TableCell>
                    )}
                    {/* Costo */}
                    <TableCell>
                      {isEditing ? (
                        <Input
                          type="number"
                          step="0.01"
                          value={currentData.cost}
                          onChange={(e) => handleChange("cost", parseFloat(e.target.value) || 0)}
                          className="h-auto w-20 py-0 px-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      ) : (
                        "$ " + i.cost
                      )}
                    </TableCell>

                    {/* Acciones */}
                    <TableCell className="text-right">
                      {isEditing ? (
                        <div className="flex gap-1 justify-end">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={handleSave}
                            title="Guardar"
                          >
                            <Check className="w-4 h-4 text-green-600"/>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={handleCancel}
                            title="Cancelar"
                          >
                            <X className="w-4 h-4 text-red-600"/>
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-1 justify-end">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleEdit(i)}
                            title="Editar"
                          >
                            <Edit className="w-4 h-4"/>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleDelete(i.id)}
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4"/>
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertsPanel lowStock={lowStock} />
    </div>
  );
}
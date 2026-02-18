import { useMemo, useState , useEffect} from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import HeaderBar from "@/components/HeaderBar";
import InventoryTable from "@/components/InventoryTable";
import RecipeCard from "@/components/RecipeCard";
import RecipeForm from "@/components/RecipeForm";
import SalesCatalog from "@/components/SalesCatalog";
import SalesCart from "@/components/SalesCart";
import Reports from "@/components/Reports";
import { initialInventory, initialRecipes, Ingredient } from "@/data/mock";
import { runAutoTests } from "@/utils/test";
import axios from "axios";

export default function App() {
  const [activeTab, setActiveTab] = useState("inventario");
  const [inventory, setInventory] = useState<Ingredient[]>(initialInventory || []);
  const [recipes, setRecipes] = useState(initialRecipes || []);
  const [search, setSearch] = useState("");
  const [editingRecipe, setEditingRecipe] = useState<any>(null);

  // ventas
  const [cartLines, setCartLines] = useState<any[]>([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get<Ingredient[]>("http://localhost:3000/ingredient");
        setInventory(response.data);
      } catch (error) {
        console.error("Error al cargar inventario:", error);
      }
    };
    fetchInventory();
  }, []); 

  const totalCart = useMemo(() => {
    return cartLines.reduce((acc, line) => {
      const rec = recipes.find((r: any) => r.id === line.recipeId);
      if (!rec) return acc;
      return acc + (rec.pricePerUnit || 0) * line.qty;
    }, 0);
  }, [cartLines, recipes]);

  const updateInventoryItem = (updatedIngredient: Ingredient) => {
    setInventory(prev => 
      prev.map(item => 
        item.id === updatedIngredient.id ? updatedIngredient : item
      )
    );
  };

  // receta borrador
  const blankRecipe = { id: "", name: "", yieldUnits: 12, steps: "", items: [], pricePerUnit: 0 } as any;
  const [draft, setDraft] = useState<any>(blankRecipe);

  const filteredInventory = useMemo(() => {
    if (!inventory || !Array.isArray(inventory)) return [];
    return inventory.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));
  }, [inventory, search]);

  const lowStock = useMemo(() => {
    if (!inventory || !Array.isArray(inventory)) return [];
    return inventory.filter((i) => i.stock <= i.min);
  }, [inventory]);



  const saveRecipe = () => {
    if (!draft.name) return;
    
    if (editingRecipe) {
      // Actualizar receta existente
      setRecipes((prev) => 
        prev.map((r: any) => r.id === editingRecipe.id ? { ...draft, id: editingRecipe.id } : r)
      );
      setEditingRecipe(null);
    } else {
      // Crear nueva receta
      const id = draft.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      const newR = { ...draft, id };
      setRecipes((prev) => [...prev, newR]);
    }
    
    setDraft(blankRecipe);
  };

  const editRecipe = (recipe: any) => {
    setDraft(recipe);
    setEditingRecipe(recipe);
    setActiveTab("recetas");
  };

  const deleteRecipe = (recipe: any) => {
    if(confirm(`¿Eliminar la receta "${recipe.name}"? Esta acción no se puede deshacer.`)) {
      setRecipes((prev) => prev.filter((r: any) => r.id !== recipe.id));
    }
  };

  const cancelEditRecipe = () => {
    setDraft(blankRecipe);
    setEditingRecipe(null);
  }

  


  const addToCart = (recipeId: string) => {
    setCartLines((prev) => {
      const exists = prev.find((l: any) => l.recipeId === recipeId);
      if (exists) return prev.map((l: any) => (l.recipeId === recipeId ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { recipeId, qty: 1 }];
    });
  };

  const registerSaleMock = () => {
    const updated = [...inventory];
    cartLines.forEach((line) => {
      const rec: any = recipes.find((r: any) => r.id === line.recipeId);
      if (!rec) return;
      (rec.items || []).forEach((it: any) => {
        const idx = updated.findIndex((x: any) => x.id === it.inventoryId);
        if (idx >= 0) updated[idx] = { ...updated[idx], stock: Math.max(0, updated[idx].stock - it.qty * line.qty) };
      });
    });
    setInventory(updated);
    setCartLines([]);
  };

  const autoTests = useMemo(() => runAutoTests(), []);

  return (
    <div className="min-h-screen w-full bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50">
      <HeaderBar search={search} setSearch={setSearch} setActiveTab={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 max-w-xl">
            <TabsTrigger value="inventario">Inventario</TabsTrigger>
            <TabsTrigger value="recetas">Recetas</TabsTrigger>
            <TabsTrigger value="ventas">Ventas</TabsTrigger>
            <TabsTrigger value="reportes">Reportes</TabsTrigger>
          </TabsList>

          <TabsContent value="inventario">
            <InventoryTable
              inventory={inventory}
              setInventory={setInventory}
              filteredInventory={filteredInventory}
              lowStock={lowStock}
              updateInventoryItem={updateInventoryItem}
            />
          </TabsContent>

          <TabsContent value="recetas">
            <div className="grid lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 grid md:grid-cols-2 gap-4">
                {recipes.map((r: any) => (
                  <RecipeCard 
                    key={r.id} 
                    r={r} 
                    inventory={inventory} 
                    onAddToCart={addToCart}
                    onEdit={editRecipe}
                    onDelete={deleteRecipe}
                  />
                ))}
                {recipes.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-muted-foreground">
                    <p>No hay recetas creadas aún.</p>
                    <p className="text-sm mt-2">Usa el formulario de la derecha para crear tu primera receta.</p>
                  </div>
                )}
              </div>
              <RecipeForm 
                draft={draft} 
                setDraft={setDraft} 
                inventory={inventory} 
                onSave={saveRecipe}
                onCancel={editingRecipe ? cancelEditRecipe : undefined}
                isEditing={!!editingRecipe}
              />
            </div>
          </TabsContent>

          <TabsContent value="ventas">
            <div className="grid lg:grid-cols-3 gap-4">
              <SalesCatalog recipes={recipes} onAddToCart={addToCart} />
              <SalesCart recipes={recipes} cartLines={cartLines} setCartLines={setCartLines} onRegisterSale={registerSaleMock} totalCart={totalCart} />
            </div>
          </TabsContent>

          <TabsContent value="reportes">
            <Reports lowStock={lowStock} autoTests={autoTests} />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="py-8 text-center text-xs text-neutral-500">
        Moxito
      </footer>
    </div>
  );
}
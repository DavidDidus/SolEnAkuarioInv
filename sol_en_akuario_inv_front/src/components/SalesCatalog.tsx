import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Cake, ShoppingCart } from "lucide-react";
import { currency } from "@/utils/calc";

export default function SalesCatalog({ recipes, onAddToCart }: any) {
  return (
    <Card className="lg:col-span-2 shadow-sm">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-lg">Catálogo de productos</CardTitle>
        <div className="text-sm text-neutral-500">Agrega al carrito para registrar la venta</div>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-4">
        {recipes.map((r: any) => (
          <Card key={r.id} className="border rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Cake className="w-4 h-4"/>{r.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Precio</span>
                <span className="font-semibold">{currency(r.pricePerUnit)}</span>
              </div>
              <div className="flex justify-end">
                <Button size="sm" onClick={() => onAddToCart(r.id)}>
                  <ShoppingCart className="w-4 h-4 mr-1"/> Añadir
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
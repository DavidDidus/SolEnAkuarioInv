import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import { currency } from "@/utils/calc";

export default function SalesCart({ recipes, cartLines, setCartLines, onRegisterSale, totalCart }: any) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Carrito de venta</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {cartLines.length === 0 && (
          <p className="text-sm text-neutral-500">El carrito está vacío.</p>
        )}
        {cartLines.map((line: any) => {
          const rec = recipes.find((r: any) => r.id === line.recipeId);
          if (!rec) return null;
          return (
            <div key={line.recipeId} className="flex items-center justify-between border rounded-xl p-2">
              <div>
                <p className="font-medium">{rec.name}</p>
                <div className="text-xs text-neutral-500">{line.qty} × {currency(rec.pricePerUnit)}</div>
              </div>
              <div className="flex items-center gap-2">
                <Input type="number" className="w-20" value={line.qty}
                  onChange={(e) => {
                    const v = Math.max(1, Number(e.target.value));
                    setCartLines((prev: any[]) => prev.map((l: any) => l.recipeId === line.recipeId ? { ...l, qty: v } : l));
                  }} />
                <Button variant="ghost" size="icon" onClick={() => setCartLines((prev: any[]) => prev.filter((l: any) => l.recipeId !== line.recipeId))}>
                  <Trash2 className="w-4 h-4"/>
                </Button>
              </div>
            </div>
          );
        })}

        <div className="border rounded-2xl p-3 bg-neutral-50 dark:bg-neutral-800">
          <div className="flex items-center justify-between text-sm">
            <span>Total</span>
            <span className="font-semibold">{currency(totalCart)}</span>
          </div>
        </div>

        <Button className="w-full" disabled={cartLines.length === 0} onClick={onRegisterSale}>Registrar venta</Button>
      </CardContent>
    </Card>
  );
}   
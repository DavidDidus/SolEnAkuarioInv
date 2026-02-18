import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { weeklyData } from "@/data/mock";

export default function Reports({ lowStock, autoTests }: any) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5"/>Ventas semanales</CardTitle>
        </CardHeader>
        <CardContent style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Insumos a reponer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {lowStock.length === 0 && <p className="text-sm text-neutral-500">Sin faltantes.</p>}
          {lowStock.map((i: any) => (
            <div key={i.id} className="flex items-center justify-between p-3 rounded-xl bg-rose-50 dark:bg-rose-950 border border-rose-200 dark:border-rose-800">
              <div>
                <p className="font-medium">{i.name}</p>
                <p className="text-xs text-neutral-500">Stock {i.stock} {i.unit} / Mín. {i.min}</p>
              </div>
              <Badge variant="destructive">Bajo stock</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-sm md:col-span-2">
        <CardHeader>
          <CardTitle>Pruebas (auto)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {autoTests.map((t: any, idx: number) => (
            <div key={idx} className={"flex items-start justify-between p-3 rounded-xl border " + (t.pass ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800") }>
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-300">{t.details}</p>
              </div>
              <Badge variant={t.pass ? "secondary" : "destructive"}>{t.pass ? "OK" : "FALLA"}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
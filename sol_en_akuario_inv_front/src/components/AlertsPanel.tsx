import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AlertsPanel({ lowStock }: any) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Alertas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {lowStock.length === 0 && (
          <p className="text-sm text-neutral-500">No hay alertas por ahora. ¡Todo en orden! 🎉</p>
        )}
        {lowStock.map((i: any) => (
          <div key={i.id} className="flex items-center justify-between p-3 rounded-xl bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800">
            <div>
              <p className="font-medium">{i.name}</p>
              <p className="text-xs text-neutral-500">Stock {i.stock} {i.unit} (mín. {i.min})</p>
            </div>
            <Badge>Reponer</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
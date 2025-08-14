// /frontend/src/app/dashboard/page.tsx
import { DollarSign, Package, PackageCheck } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { InventoryChart } from "@/components/inventory-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LowStockTable } from "@/components/dashboard/low-stock-table";

export const dynamic = "force-dynamic";

// Fetcher para obtener todos los datos de una vez
async function getDashboardData() {
  try {
    const res = await fetch(
      "http://localhost:8000/api/v1/dashboard/full-stats",
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Failed to fetch stats");
    return res.json();
  } catch (error) {
    console.error("Dashboard data fetch error:", error);
    return null;
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  if (!data) {
    return (
      <div className="container py-12">
        Error al cargar los datos del dashboard.
      </div>
    );
  }

  // Preparamos los datos para el gráfico de barras
  const barChartData = data.category_summaries.map((item: any) => ({
    name: item.name,
    "Unidades Totales": item.total_stock,
  }));

  return (
    <div className="container py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard de Inventario
        </h1>
        <a href="/" className="text-sm text-primary hover:underline">
          &larr; Volver al Inicio
        </a>
      </div>

      {/* Grid para los componentes del dashboard */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* KPIs Principales */}
        <StatCard
          title="Valor Total del Inventario"
          value={`$${data.total_inventory_value.toLocaleString("en-US")}`}
          icon={DollarSign}
        />
        <StatCard
          title="Total Unidades en Stock"
          value={data.total_stock_units}
          icon={PackageCheck}
        />
        <StatCard
          title="Productos Únicos"
          value={data.total_products}
          icon={Package}
        />
      </div>

      <div className="grid gap-6 mt-6 md:grid-cols-5">
        {/* Gráfico de Barras */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Stock por Categoría</CardTitle>
            <CardDescription>
              Cantidad de unidades por cada categoría de producto.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <InventoryChart data={barChartData} />
          </CardContent>
        </Card>

        {/* Tabla de Bajo Stock */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Alerta: Bajo Stock</CardTitle>
            <CardDescription>
              Productos con menos de 10 unidades restantes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LowStockTable products={data.low_stock_products} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

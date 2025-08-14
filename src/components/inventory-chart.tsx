// /frontend/src/components/inventory-chart.tsx
"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

interface ChartProps {
  data: {
    name: string;
    "Unidades Totales": number;
  }[];
}

function formatShort(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
}

export function InventoryChart({ data }: ChartProps) {
  const chartConfig = {
    "Unidades Totales": {
      label: "Unidades Totales:\u00A0",
      color: "hsl(var(--primary))",
    },
  };

  // Estado vacío elegante
  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border p-8 text-center text-sm text-muted-foreground">
        No hay datos para mostrar.
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="
        w-full min-h-[220px]
        rounded-xl border
        p-4 md:p-6
        bg-background/60 backdrop-blur
      "
    >
      <ResponsiveContainer width="100%" aspect={16 / 9} minHeight={220}>
        <BarChart
          data={data}
          accessibilityLayer
          margin={{ top: 24, right: 16, bottom: 12, left: 8 }}
        >
          {/* Líneas guía suaves para facilitar lectura horizontal */}
          <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.5} />

          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            height={36}
            tickMargin={10}
            // Mantén etiquetas cortas para evitar solapado
            tickFormatter={(value) => String(value).slice(0, 12)}
            className="text-xs md:text-sm fill-muted-foreground"
          />

          <YAxis
            tickLine={false}
            axisLine={false}
            width={32}
            tickMargin={8}
            tickFormatter={formatShort}
            className="text-xs md:text-sm fill-muted-foreground"
          />

          <ChartTooltip
            cursor={{ fill: "hsl(var(--muted) / 0.35)" }}
            content={<ChartTooltipContent indicator="dot" />}
          />

          <Bar
            dataKey="Unidades Totales"
            // usa la variable generada por ChartContainer (no cambiamos el key)
            fill="var(--color-Unidades Totales)"
            radius={[8, 8, 0, 0]}
            maxBarSize={48}
          >
            {/* Valor encima de la barra para lectura rápida */}
            <LabelList
              dataKey="Unidades Totales"
              position="top"
              className="fill-foreground/80 text-[10px] md:text-xs"
              formatter={(v: number) => formatShort(v)}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

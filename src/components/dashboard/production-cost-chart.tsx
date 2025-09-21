
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { recipes } from "@/lib/recipes-data"
import { ChartContainer, ChartTooltipContent } from "../ui/chart"

const recipe = recipes[0];
const totalProcessCost = recipe.processSteps.reduce((acc, step) => acc + step.cost, 0);
const totalMaterialCost = recipe.rawMaterials.reduce((acc, material) => acc + material.cost, 0);
const totalCost = totalProcessCost + totalMaterialCost;

const chartData = [
  { name: 'Cost', 'Process': totalProcessCost, 'Material': totalMaterialCost, 'Total': totalCost },
];

const chartConfig = {
  Process: {
    label: "Process",
    color: "hsl(var(--chart-1))",
  },
  Material: {
    label: "Material",
    color: "hsl(var(--chart-2))",
  },
  Total: {
    label: "Total",
    color: "hsl(var(--primary))",
  }
}

export default function ProductionCostChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} layout="vertical" margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fontSize: 12 }}
            hide
          />
          <XAxis 
            type="number"
            tickFormatter={(value) => `$${value}`}
            tick={{ fontSize: 12 }}
            tickMargin={10}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <Legend />
          <Bar dataKey="Process" fill="var(--color-Process)" radius={4} />
          <Bar dataKey="Material" fill="var(--color-Material)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

    
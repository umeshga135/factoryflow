
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Line } from "recharts"
import { recipes } from "@/lib/recipes-data"
import { ChartContainer, ChartTooltipContent } from "../ui/chart"

const productionData = [
    { date: 'Mon', count: 800 },
    { date: 'Tue', count: 950 },
    { date: 'Wed', count: 1100 },
    { date: 'Thu', count: 980 },
    { date: 'Fri', count: 1200 },
    { date: 'Sat', count: 400 },
    { date: 'Sun', count: 150 },
]

const chartConfig = {
  count: {
    label: "Actual",
    color: "hsl(var(--primary))",
  },
  target: {
    label: "Target",
    color: "hsl(var(--chart-2))",
  }
}

export default function ProductionSummaryChart({ target }: { target: number }) {
  const dataWithTarget = productionData.map(d => ({ ...d, target }));
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={dataWithTarget} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            tickFormatter={(value) => `${value}`}
            tick={{ fontSize: 12 }}
            tickMargin={10}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <Legend />
          <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          <Line type="monotone" dataKey="target" stroke="var(--color-target)" strokeWidth={2} dot={false} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

    
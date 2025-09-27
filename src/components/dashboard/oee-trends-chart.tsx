
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { Machine } from "@/lib/types"
import { Card } from "../ui/card"
import { ChartContainer, ChartTooltipContent } from "../ui/chart"

const chartConfig = {
  availability: {
    label: "Availability",
    color: "hsl(var(--chart-1))",
  },
  performance: {
    label: "Performance",
    color: "hsl(var(--chart-2))",
  },
  quality: {
    label: "Quality",
    color: "hsl(var(--chart-3))",
  },
  overall: {
    label: "Overall OEE",
    color: "hsl(var(--primary))",
  },
}

export default function OEETrendsChart({ machines }: { machines: Machine[] }) {
  const chartData = machines.map(m => ({
    name: m.name.split(' ')[0] + ' ' + m.name.split(' ')[1],
    availability: m.oee.availability * 100,
    performance: m.oee.performance * 100,
    quality: m.oee.quality * 100,
    overall: m.oee.overall * 100,
  }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            tickFormatter={(value) => `${value}%`}
            tick={{ fontSize: 12 }}
            tickMargin={10}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
          <Legend />
          <Bar dataKey="availability" fill="var(--color-availability)" radius={4} />
          <Bar dataKey="performance" fill="var(--color-performance)" radius={4} />
          <Bar dataKey="quality" fill="var(--color-quality)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

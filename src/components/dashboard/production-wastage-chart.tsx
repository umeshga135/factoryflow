
"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"

import { recipes } from "@/lib/recipes-data"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const recipe = recipes[0];
const chartData = recipe.qualityReport.commonDefects.map(defect => ({
    type: defect.type,
    percentage: defect.percentage,
    fill: `var(--color-${defect.type.toLowerCase().replace(/\s/g, '-')})`,
}))

const chartConfig = {
  percentage: {
    label: "%",
  },
  "casting-porosity": {
    label: "Casting Porosity",
    color: "hsl(var(--chart-1))",
  },
  "incorrect-winding": {
    label: "Incorrect Winding",
    color: "hsl(var(--chart-2))",
  },
  "seal-leakage": {
    label: "Seal Leakage",
    color: "hsl(var(--chart-3))",
  },
  "cosmetic-scratch": {
    label: "Cosmetic Scratch",
    color: "hsl(var(--chart-4))",
  },
}

export default function ProductionWastageChart() {
  const totalPercentage = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.percentage, 0)
  }, [])

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[250px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="percentage"
          nameKey="type"
          innerRadius={60}
          strokeWidth={5}
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground text-3xl font-bold"
                    >
                      {`${(recipe.qualityReport.defectRate * 100).toFixed(1)}%`}
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 24}
                      className="fill-muted-foreground"
                    >
                      Defect Rate
                    </tspan>
                  </text>
                )
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}

    
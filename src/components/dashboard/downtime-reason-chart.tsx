
"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"

import { downtimeReasons } from "@/lib/downtime-data"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"


const chartConfig = downtimeReasons.reduce((acc, reason) => {
    acc[reason.reason.toLowerCase().replace(/\s/g, '-')] = {
        label: reason.reason,
        color: reason.color,
    }
    return acc;
}, {} as any)

export default function DowntimeReasonChart() {
  const chartData = downtimeReasons.map(item => ({...item, name: item.reason, fill: item.color}))
  
  return (
    <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
            <CardTitle>Downtime Analysis</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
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
                    dataKey="duration"
                    nameKey="reason"
                    innerRadius={60}
                    strokeWidth={5}
                >
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="reason" />} />
                </PieChart>
            </ChartContainer>
        </CardContent>
   </Card>
  )
}

    
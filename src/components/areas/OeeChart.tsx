
"use client"

import { ChartContainer } from "@/components/ui/chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart } from "recharts"

export function OeeChart({ value }: { value: number }) {
    const chartData = [
        { name: "OEE", value: value, fill: "#FDE047" },
        { name: "Remaining", value: 100 - value, fill: "hsl(var(--muted))" },
    ];
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>OEE (Day)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="w-full aspect-square relative">
                    <ChartContainer config={{}} className="absolute inset-0">
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                startAngle={90}
                                endAngle={450}
                                cornerRadius={5}
                            />
                        </PieChart>
                    </ChartContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <p className="text-muted-foreground">OEE</p>
                        <p className="text-4xl font-bold">{value}%</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

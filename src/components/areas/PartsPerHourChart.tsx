
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line } from "recharts";

interface PartsPerHourChartProps {
    data: { hour: number; produced: number; target: number }[];
}

export function PartsPerHourChart({ data }: PartsPerHourChartProps) {
    const chartData = data.map(d => ({
        ...d,
        name: d.hour.toString(),
        // To show red/green bars
        onTarget: d.produced >= d.target ? d.produced : null,
        belowTarget: d.produced < d.target ? d.produced : null,
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Parts per Hour</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <YAxis 
                            stroke="hsl(var(--muted-foreground))" 
                            fontSize={12}
                            tickFormatter={(value) => `${value / 1000}K`}
                            domain={[0, 15000]}
                        />
                        <Tooltip />
                        <Bar dataKey="onTarget" stackId="a" fill="#22C55E" name="Produced (On Target)" />
                        <Bar dataKey="belowTarget" stackId="a" fill="#EF4444" name="Produced (Below Target)"/>
                        <Line type="monotone" dataKey="target" stroke="#111827" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Target"/>
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}


'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line } from "recharts";

interface PartsPerDayChartProps {
    data: { date: string; value: number; target: number }[];
}

export function PartsPerDayChart({ data }: PartsPerDayChartProps) {
    const chartData = data.map(d => ({
        ...d,
        name: d.date,
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Parts per Day</CardTitle>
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
                            domain={[0, 300000]}
                        />
                        <Tooltip />
                        <Bar dataKey="value" fill="#EF4444" name="Produced" />
                        <Line type="monotone" dataKey="target" stroke="#111827" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Target"/>
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

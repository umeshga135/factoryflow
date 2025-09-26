
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Rectangle } from "recharts";

interface RealtimeStatusTimelineProps {
    data: { time: number; downtime: number; slow: number; production: number; setup: number }[];
}

const formatXAxis = (tickItem: number) => {
    return `${tickItem.toString().padStart(2, '0')}:00`;
};

export function RealtimeStatusTimeline({ data }: RealtimeStatusTimelineProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Realtime Status Timeline</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={100}>
                    <BarChart
                        layout="vertical"
                        data={[{name: 'Status', ...data.reduce((acc, curr) => {
                            Object.keys(curr).forEach(key => {
                                if (key !== 'time') {
                                    //@ts-ignore
                                    acc[key] = (acc[key] || 0) + curr[key];
                                }
                            });
                            return acc;
                        }, {downtime: 0, slow: 0, production: 0, setup: 0})}]}
                        stackOffset="expand"
                        margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                    >
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" hide />
                        <Tooltip />
                        <Bar dataKey="downtime" fill="#EF4444" stackId="a" />
                        <Bar dataKey="slow" fill="#FDE047" stackId="a" />
                        <Bar dataKey="production" fill="#22C55E" stackId="a" />
                        <Bar dataKey="setup" fill="#3B82F6" stackId="a" />
                         <Legend
                            wrapperStyle={{ bottom: 0, left: 20 }}
                            payload={[
                                { value: 'Downtime', type: 'square', color: '#EF4444' },
                                { value: 'Slow', type: 'square', color: '#FDE047' },
                                { value: 'Production', type: 'square', color: '#22C55E' },
                                { value: 'Setup', type: 'square', color: '#3B82F6' },
                            ]}
                         />
                    </BarChart>
                </ResponsiveContainer>
                 <div className="flex justify-between text-xs text-muted-foreground px-5">
                    <span>20:00</span>
                    <span>21:00</span>
                    <span>22:00</span>
                    <span>23:00</span>
                    <span>00:00</span>
                    <span>01:00</span>
                    <span>02:00</span>
                    <span>03:00</span>
                    <span>04:00</span>
                    <span>05:00</span>
                    <span>06:00</span>
                    <span>07:00</span>
                    <span>08:00</span>
                </div>
            </CardContent>
        </Card>
    );
}

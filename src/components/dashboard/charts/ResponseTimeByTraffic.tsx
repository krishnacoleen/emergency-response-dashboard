import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const TRAFFIC_ORDER = ['Low', 'Medium', 'High', 'Very High'];

export function ResponseTimeByTraffic() {
  const { filteredData } = useDashboard();

  const chartData = useMemo(() => {
    if (filteredData.length === 0) return [];

    const trafficMap = new Map<string, { total: number; count: number }>();

    filteredData.forEach((record) => {
      const existing = trafficMap.get(record.Traffic_Congestion) || { total: 0, count: 0 };
      trafficMap.set(record.Traffic_Congestion, {
        total: existing.total + record.Response_Time,
        count: existing.count + 1,
      });
    });

    return Array.from(trafficMap.entries())
      .map(([name, { total, count }]) => ({
        name,
        avgResponseTime: Number((total / count).toFixed(2)),
        count,
      }))
      .sort((a, b) => {
        const indexA = TRAFFIC_ORDER.indexOf(a.name);
        const indexB = TRAFFIC_ORDER.indexOf(b.name);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });
  }, [filteredData]);

  if (chartData.length === 0) return null;

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Response Time vs Traffic Congestion</CardTitle>
        <CardDescription>
          How traffic levels impact emergency response times
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ left: 0, right: 20 }}>
              <defs>
                <linearGradient id="colorResponseTime" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="name" 
                className="text-xs fill-muted-foreground"
              />
              <YAxis 
                className="text-xs fill-muted-foreground"
                tickFormatter={(value) => `${value} min`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number, name: string) => [
                  `${value} min`,
                  name === 'avgResponseTime' ? 'Avg Response Time' : name,
                ]}
              />
              <Area
                type="monotone"
                dataKey="avgResponseTime"
                stroke="#ef4444"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorResponseTime)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

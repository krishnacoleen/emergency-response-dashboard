import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function ResponseTimeByRegion() {
  const { filteredData } = useDashboard();

  const chartData = useMemo(() => {
    if (filteredData.length === 0) return [];

    const regionMap = new Map<string, { total: number; count: number }>();

    filteredData.forEach((record) => {
      const existing = regionMap.get(record.Region_Type) || { total: 0, count: 0 };
      regionMap.set(record.Region_Type, {
        total: existing.total + record.Response_Time,
        count: existing.count + 1,
      });
    });

    return Array.from(regionMap.entries())
      .map(([name, { total, count }]) => ({
        name,
        avgResponseTime: Number((total / count).toFixed(2)),
        count,
      }))
      .sort((a, b) => b.avgResponseTime - a.avgResponseTime);
  }, [filteredData]);

  if (chartData.length === 0) return null;

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Average Response Time by Region</CardTitle>
        <CardDescription>
          Comparing emergency response times across different region types
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                className="text-xs fill-muted-foreground"
                tickFormatter={(value) => `${value} min`}
              />
              <YAxis 
                type="category" 
                dataKey="name" 
                className="text-xs fill-muted-foreground"
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`${value} min`, 'Avg Response Time']}
              />
              <Bar dataKey="avgResponseTime" radius={[0, 4, 4, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

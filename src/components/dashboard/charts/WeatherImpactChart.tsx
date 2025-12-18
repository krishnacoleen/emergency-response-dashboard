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

const WEATHER_COLORS: Record<string, string> = {
  'Clear': '#3b82f6',
  'Sunny': '#f59e0b',
  'Cloudy': '#6b7280',
  'Rainy': '#06b6d4',
  'Stormy': '#7c3aed',
  'Foggy': '#9ca3af',
  'Snowy': '#e5e7eb',
};

export function WeatherImpactChart() {
  const { filteredData } = useDashboard();

  const chartData = useMemo(() => {
    if (filteredData.length === 0) return [];

    const weatherMap = new Map<string, { total: number; count: number }>();

    filteredData.forEach((record) => {
      const existing = weatherMap.get(record.Weather_Condition) || { total: 0, count: 0 };
      weatherMap.set(record.Weather_Condition, {
        total: existing.total + record.Response_Time,
        count: existing.count + 1,
      });
    });

    return Array.from(weatherMap.entries())
      .map(([name, { total, count }]) => ({
        name,
        avgResponseTime: Number((total / count).toFixed(2)),
        count,
      }))
      .sort((a, b) => b.avgResponseTime - a.avgResponseTime);
  }, [filteredData]);

  if (chartData.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Response Time by Weather Condition</CardTitle>
        <CardDescription>
          Impact of weather on emergency response times
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ left: 0, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="name" 
                className="text-xs fill-muted-foreground"
                angle={-45}
                textAnchor="end"
                height={80}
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
                formatter={(value: number) => [`${value} min`, 'Avg Response Time']}
              />
              <Bar dataKey="avgResponseTime" radius={[4, 4, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={WEATHER_COLORS[entry.name] || '#8b5cf6'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

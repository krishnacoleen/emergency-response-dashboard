import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

const COLORS = {
  'Low': '#10b981',
  'Medium': '#f59e0b',
  'High': '#ef4444',
  'Critical': '#7c2d12',
};

export function SeverityDistribution() {
  const { filteredData } = useDashboard();

  const chartData = useMemo(() => {
    if (filteredData.length === 0) return [];

    const severityMap = new Map<string, number>();

    filteredData.forEach((record) => {
      const count = severityMap.get(record.Incident_Severity) || 0;
      severityMap.set(record.Incident_Severity, count + 1);
    });

    return Array.from(severityMap.entries())
      .map(([name, value]) => ({
        name,
        value,
        percentage: ((value / filteredData.length) * 100).toFixed(1),
      }))
      .sort((a, b) => {
        const order = ['Low', 'Medium', 'High', 'Critical'];
        return order.indexOf(a.name) - order.indexOf(b.name);
      });
  }, [filteredData]);

  if (chartData.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Incident Severity Distribution</CardTitle>
        <CardDescription>
          Breakdown of incidents by severity level
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                labelLine={false}
              >
                {chartData.map((entry) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={COLORS[entry.name as keyof typeof COLORS] || '#8b5cf6'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [value.toLocaleString(), 'Incidents']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

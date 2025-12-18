import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
} from 'recharts';

const TRAFFIC_VALUES: Record<string, number> = {
  'Low': 1,
  'Medium': 2,
  'High': 3,
  'Very High': 4,
};

const SEVERITY_COLORS: Record<string, string> = {
  'Low': '#10b981',
  'Medium': '#f59e0b',
  'High': '#ef4444',
  'Critical': '#7c2d12',
};

export function TrafficVsResponseScatter() {
  const { filteredData } = useDashboard();

  const { chartData, severities } = useMemo(() => {
    if (filteredData.length === 0) return { chartData: {}, severities: [] };

    const severitySet = new Set<string>();
    const grouped: Record<string, Array<{ x: number; y: number; z: number }>> = {};

    // Sample data for better performance (max 500 points per severity)
    const sampled = filteredData.length > 2000 
      ? filteredData.filter((_, i) => i % Math.ceil(filteredData.length / 2000) === 0)
      : filteredData;

    sampled.forEach((record) => {
      const severity = record.Incident_Severity;
      severitySet.add(severity);
      
      if (!grouped[severity]) {
        grouped[severity] = [];
      }
      
      grouped[severity].push({
        x: TRAFFIC_VALUES[record.Traffic_Congestion] || 0,
        y: record.Response_Time,
        z: record.Distance_to_Incident,
      });
    });

    return { 
      chartData: grouped, 
      severities: Array.from(severitySet).sort() 
    };
  }, [filteredData]);

  if (Object.keys(chartData).length === 0) return null;

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Traffic Congestion vs Response Time</CardTitle>
        <CardDescription>
          Scatter plot showing the relationship between traffic levels and response times, colored by severity
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ left: 0, right: 20, top: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                dataKey="x" 
                name="Traffic" 
                domain={[0.5, 4.5]}
                ticks={[1, 2, 3, 4]}
                tickFormatter={(value) => ['', 'Low', 'Medium', 'High', 'V.High'][value] || ''}
                className="text-xs fill-muted-foreground"
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                name="Response Time"
                className="text-xs fill-muted-foreground"
                tickFormatter={(value) => `${value} min`}
              />
              <ZAxis type="number" dataKey="z" range={[20, 200]} name="Distance" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number, name: string) => {
                  if (name === 'Traffic') {
                    return [['', 'Low', 'Medium', 'High', 'Very High'][value] || value, name];
                  }
                  if (name === 'Response Time') {
                    return [`${value.toFixed(1)} min`, name];
                  }
                  return [`${value.toFixed(1)} km`, name];
                }}
              />
              {severities.map((severity) => (
                <Scatter
                  key={severity}
                  name={severity}
                  data={chartData[severity]}
                  fill={SEVERITY_COLORS[severity] || '#8b5cf6'}
                  opacity={0.6}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-4">
          {severities.map((severity) => (
            <div key={severity} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: SEVERITY_COLORS[severity] || '#8b5cf6' }}
              />
              <span className="text-sm text-muted-foreground">{severity}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

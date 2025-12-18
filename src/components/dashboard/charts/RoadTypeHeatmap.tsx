import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';

export function RoadTypeHeatmap() {
  const { filteredData } = useDashboard();

  const { heatmapData, roadTypes, regions, maxValue } = useMemo(() => {
    if (filteredData.length === 0) {
      return { heatmapData: new Map(), roadTypes: [], regions: [], maxValue: 0 };
    }

    const dataMap = new Map<string, number>();
    const roadSet = new Set<string>();
    const regionSet = new Set<string>();
    let max = 0;

    filteredData.forEach((record) => {
      const key = `${record.Road_Type}-${record.Region_Type}`;
      roadSet.add(record.Road_Type);
      regionSet.add(record.Region_Type);
      
      const existing = dataMap.get(key) || { total: 0, count: 0 };
      const newTotal = (existing as any).total + record.Response_Time;
      const newCount = (existing as any).count + 1;
      const avg = newTotal / newCount;
      
      dataMap.set(key, avg);
      if (avg > max) max = avg;
    });

    // Recalculate with proper averages
    const avgMap = new Map<string, number>();
    const countMap = new Map<string, { total: number; count: number }>();
    
    filteredData.forEach((record) => {
      const key = `${record.Road_Type}-${record.Region_Type}`;
      const existing = countMap.get(key) || { total: 0, count: 0 };
      countMap.set(key, {
        total: existing.total + record.Response_Time,
        count: existing.count + 1,
      });
    });

    countMap.forEach((value, key) => {
      avgMap.set(key, value.total / value.count);
    });

    const maxAvg = Math.max(...Array.from(avgMap.values()));

    return {
      heatmapData: avgMap,
      roadTypes: Array.from(roadSet).sort(),
      regions: Array.from(regionSet).sort(),
      maxValue: maxAvg,
    };
  }, [filteredData]);

  if (roadTypes.length === 0) return null;

  const getColor = (value: number) => {
    const intensity = value / maxValue;
    if (intensity < 0.25) return 'bg-emerald-500/80';
    if (intensity < 0.5) return 'bg-yellow-500/80';
    if (intensity < 0.75) return 'bg-orange-500/80';
    return 'bg-red-500/80';
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Response Time Heatmap: Road Type × Region</CardTitle>
        <CardDescription>
          Identifying traffic bottlenecks by road and region combinations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left text-sm font-medium text-muted-foreground p-2">
                  Road Type
                </th>
                {regions.map((region) => (
                  <th
                    key={region}
                    className="text-center text-sm font-medium text-muted-foreground p-2"
                  >
                    {region}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {roadTypes.map((road) => (
                <tr key={road}>
                  <td className="text-sm font-medium p-2 text-foreground">{road}</td>
                  {regions.map((region) => {
                    const value = heatmapData.get(`${road}-${region}`) || 0;
                    return (
                      <td key={region} className="p-1">
                        <div
                          className={`${getColor(value)} rounded-md p-3 text-center transition-all hover:scale-105`}
                        >
                          <span className="text-sm font-bold text-white">
                            {value.toFixed(1)}
                          </span>
                          <span className="text-xs text-white/80 block">min</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-emerald-500/80" />
            <span className="text-xs text-muted-foreground">Fast (&lt;25%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500/80" />
            <span className="text-xs text-muted-foreground">Moderate (25-50%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-orange-500/80" />
            <span className="text-xs text-muted-foreground">Slow (50-75%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500/80" />
            <span className="text-xs text-muted-foreground">Critical (&gt;75%)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

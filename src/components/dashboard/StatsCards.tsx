import { useMemo } from 'react';
import { Clock, AlertTriangle, Car, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';

export function StatsCards() {
  const { filteredData } = useDashboard();

  const stats = useMemo(() => {
    if (filteredData.length === 0) {
      return {
        avgResponseTime: 0,
        maxResponseTime: 0,
        highSeverityCount: 0,
        highTrafficCount: 0,
      };
    }

    let total = 0;
    let maxResponseTime = 0;
    filteredData.forEach((d) => {
      total += d.Response_Time;
      if (d.Response_Time > maxResponseTime) {
        maxResponseTime = d.Response_Time;
      }
    });
    const avgResponseTime = total / filteredData.length;
    
    const highSeverityCount = filteredData.filter(
      (d) => d.Incident_Severity === 'High' || d.Incident_Severity === 'Critical'
    ).length;
    
    const highTrafficCount = filteredData.filter(
      (d) => d.Traffic_Congestion === 'High' || d.Traffic_Congestion === 'Very High'
    ).length;

    return {
      avgResponseTime,
      maxResponseTime,
      highSeverityCount,
      highTrafficCount,
    };
  }, [filteredData]);

  if (filteredData.length === 0) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Avg Response Time
          </CardTitle>
          <Clock className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {stats.avgResponseTime.toFixed(1)} min
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Across {filteredData.length.toLocaleString()} incidents
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Max Response Time
          </CardTitle>
          <AlertTriangle className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {stats.maxResponseTime.toFixed(1)} min
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Longest recorded response
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            High Severity Cases
          </CardTitle>
          <AlertTriangle className="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {stats.highSeverityCount.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {((stats.highSeverityCount / filteredData.length) * 100).toFixed(1)}% of incidents
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            High Traffic Incidents
          </CardTitle>
          <Car className="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {stats.highTrafficCount.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {((stats.highTrafficCount / filteredData.length) * 100).toFixed(1)}% affected by traffic
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

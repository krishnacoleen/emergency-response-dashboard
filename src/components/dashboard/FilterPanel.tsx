import { useMemo } from 'react';
import { Filter, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function FilterPanel() {
  const { data, filters, setFilters, filteredData } = useDashboard();

  const uniqueValues = useMemo(() => {
    if (data.length === 0) return null;
    
    return {
      regionType: [...new Set(data.map((d) => d.Region_Type))].filter(Boolean).sort(),
      incidentSeverity: [...new Set(data.map((d) => d.Incident_Severity))].filter(Boolean).sort(),
      trafficCongestion: [...new Set(data.map((d) => d.Traffic_Congestion))].filter(Boolean).sort(),
      weatherCondition: [...new Set(data.map((d) => d.Weather_Condition))].filter(Boolean).sort(),
      roadType: [...new Set(data.map((d) => d.Road_Type))].filter(Boolean).sort(),
    };
  }, [data]);

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    if (value === 'all') {
      setFilters({ ...filters, [key]: [] });
    } else {
      const currentValues = filters[key];
      if (currentValues.includes(value)) {
        setFilters({ ...filters, [key]: currentValues.filter((v) => v !== value) });
      } else {
        setFilters({ ...filters, [key]: [...currentValues, value] });
      }
    }
  };

  const clearAllFilters = () => {
    setFilters({
      regionType: [],
      incidentSeverity: [],
      trafficCongestion: [],
      weatherCondition: [],
      roadType: [],
    });
  };

  const activeFilterCount = Object.values(filters).flat().length;

  if (!uniqueValues) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              <X className="h-4 w-4 mr-1" />
              Clear all
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Showing {filteredData.length.toLocaleString()} of {data.length.toLocaleString()} records
        </p>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-2">
          <label className="text-sm font-medium">Region Type</label>
          <Select
            onValueChange={(value) => handleFilterChange('regionType', value)}
            value={filters.regionType[0] || 'all'}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              {uniqueValues.regionType.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Incident Severity</label>
          <Select
            onValueChange={(value) => handleFilterChange('incidentSeverity', value)}
            value={filters.incidentSeverity[0] || 'all'}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Severities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              {uniqueValues.incidentSeverity.map((severity) => (
                <SelectItem key={severity} value={severity}>
                  {severity}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Traffic Congestion</label>
          <Select
            onValueChange={(value) => handleFilterChange('trafficCongestion', value)}
            value={filters.trafficCongestion[0] || 'all'}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              {uniqueValues.trafficCongestion.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Weather Condition</label>
          <Select
            onValueChange={(value) => handleFilterChange('weatherCondition', value)}
            value={filters.weatherCondition[0] || 'all'}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Weather" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Weather</SelectItem>
              {uniqueValues.weatherCondition.map((weather) => (
                <SelectItem key={weather} value={weather}>
                  {weather}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Road Type</label>
          <Select
            onValueChange={(value) => handleFilterChange('roadType', value)}
            value={filters.roadType[0] || 'all'}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Roads" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roads</SelectItem>
              {uniqueValues.roadType.map((road) => (
                <SelectItem key={road} value={road}>
                  {road}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      
      {activeFilterCount > 0 && (
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-2">
            {filters.regionType.map((v) => (
              <Badge key={v} variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('regionType', v)}>
                Region: {v} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {filters.incidentSeverity.map((v) => (
              <Badge key={v} variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('incidentSeverity', v)}>
                Severity: {v} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {filters.trafficCongestion.map((v) => (
              <Badge key={v} variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('trafficCongestion', v)}>
                Traffic: {v} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {filters.weatherCondition.map((v) => (
              <Badge key={v} variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('weatherCondition', v)}>
                Weather: {v} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
            {filters.roadType.map((v) => (
              <Badge key={v} variant="secondary" className="cursor-pointer" onClick={() => handleFilterChange('roadType', v)}>
                Road: {v} <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

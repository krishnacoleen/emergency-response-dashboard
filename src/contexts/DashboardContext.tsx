import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { AmbulanceRecord, FilterState } from '@/types/ambulance';

interface DashboardContextType {
  data: AmbulanceRecord[];
  setData: (data: AmbulanceRecord[]) => void;
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  filteredData: AmbulanceRecord[];
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AmbulanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    regionType: [],
    incidentSeverity: [],
    trafficCongestion: [],
    weatherCondition: [],
    roadType: [],
  });

  const filteredData = useMemo(() => {
    return data.filter((record) => {
      if (filters.regionType.length > 0 && !filters.regionType.includes(record.Region_Type)) {
        return false;
      }
      if (filters.incidentSeverity.length > 0 && !filters.incidentSeverity.includes(record.Incident_Severity)) {
        return false;
      }
      if (filters.trafficCongestion.length > 0 && !filters.trafficCongestion.includes(record.Traffic_Congestion)) {
        return false;
      }
      if (filters.weatherCondition.length > 0 && !filters.weatherCondition.includes(record.Weather_Condition)) {
        return false;
      }
      if (filters.roadType.length > 0 && !filters.roadType.includes(record.Road_Type)) {
        return false;
      }
      return true;
    });
  }, [data, filters]);

  return (
    <DashboardContext.Provider
      value={{
        data,
        setData,
        filters,
        setFilters,
        filteredData,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}

import { useEffect } from 'react';
import { Ambulance, Activity } from 'lucide-react';
import { DashboardProvider, useDashboard } from '@/contexts/DashboardContext';
import { FilterPanel } from '@/components/dashboard/FilterPanel';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { ResponseTimeByRegion } from '@/components/dashboard/charts/ResponseTimeByRegion';
import { ResponseTimeByTraffic } from '@/components/dashboard/charts/ResponseTimeByTraffic';
import { TrafficVsResponseScatter } from '@/components/dashboard/charts/TrafficVsResponseScatter';
import { RoadTypeHeatmap } from '@/components/dashboard/charts/RoadTypeHeatmap';
import { SeverityDistribution } from '@/components/dashboard/charts/SeverityDistribution';
import { WeatherImpactChart } from '@/components/dashboard/charts/WeatherImpactChart';
import { AmbulanceRecord } from '@/types/ambulance';

function parseCSV(text: string): AmbulanceRecord[] {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map((h) => h.trim());
  
  const records: AmbulanceRecord[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());
    if (values.length !== headers.length) continue;
    
    const record: Record<string, string | number> = {};
    headers.forEach((header, index) => {
      const value = values[index];
      const numericFields = [
        'Battery_Life', 'Response_Time', 'Hospital_Capacity', 
        'Distance_to_Incident', 'Number_of_Injuries', 'Drone_Speed',
        'Ambulance_Speed', 'Payload_Weight', 'Fuel_Level'
      ];
      
      if (numericFields.includes(header)) {
        record[header] = parseFloat(value) || 0;
      } else {
        record[header] = value;
      }
    });
    
    records.push(record as unknown as AmbulanceRecord);
  }
  
  return records;
}

function DashboardContent() {
  const { data, isLoading, setData, setIsLoading } = useDashboard();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/data/emergency_response_data.csv');
        const text = await response.text();
        const records = parseCSV(text);
        setData(records);
      } catch (error) {
        console.error('Error loading CSV:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [setData, setIsLoading]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10">
              <Ambulance className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Emergency Response Time Analytics
              </h1>
              <p className="text-sm text-muted-foreground">
                Integrated Emergency Response Dataset Analysis
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Activity className="h-8 w-8 animate-pulse text-primary" />
            <span className="ml-2 text-muted-foreground">Loading data...</span>
          </div>
        )}

        {/* Dashboard Content */}
        {data.length > 0 && !isLoading && (
          <>
            {/* Filter Panel */}
            <FilterPanel />

            {/* Stats Cards */}
            <StatsCards />

            {/* Charts Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              <ResponseTimeByRegion />
              <ResponseTimeByTraffic />
            </div>

            {/* Full Width Scatter Plot */}
            <div className="grid gap-6 md:grid-cols-2">
              <TrafficVsResponseScatter />
            </div>

            {/* Heatmap */}
            <div className="grid gap-6 md:grid-cols-2">
              <RoadTypeHeatmap />
            </div>

            {/* Additional Charts */}
            <div className="grid gap-6 md:grid-cols-2">
              <SeverityDistribution />
              <WeatherImpactChart />
            </div>
          </>
        )}
      </main>

      <footer className="border-t py-4 mt-8">
  <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
    <strong>Topic: </strong>Ambulance Response Time Analytics: Identifying traffic bottlenecks affecting emergency response
    <br />
    Final Project for Health Informatics (ITE3)
    <br />
    <strong>Data Source: </strong>
    <a
      href="https://www.kaggle.com/datasets/datasetengineer/integrated-emergency-response-dataset-ierad"
      target="_blank"
      rel="noopener noreferrer"
      className="underline text-primary"
    >
       Kaggle – Integrated Emergency Response Dataset
    </a>
  </div>
</footer>

    </div>
  );
}

const Index = () => {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
};

export default Index;

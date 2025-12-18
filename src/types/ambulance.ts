export interface AmbulanceRecord {
  Timestamp: string;
  Incident_Severity: string;
  Incident_Type: string;
  Region_Type: string;
  Traffic_Congestion: string;
  Weather_Condition: string;
  Drone_Availability: string;
  Ambulance_Availability: string;
  Battery_Life: number;
  Air_Traffic: string;
  Response_Time: number;
  Hospital_Capacity: number;
  Distance_to_Incident: number;
  Number_of_Injuries: number;
  Specialist_Availability: string;
  Road_Type: string;
  Emergency_Level: string;
  Drone_Speed: number;
  Ambulance_Speed: number;
  Payload_Weight: number;
  Fuel_Level: number;
  Weather_Impact: string;
  Dispatch_Coordinator: string;
  Label: string;
}

export interface FilterState {
  regionType: string[];
  incidentSeverity: string[];
  trafficCongestion: string[];
  weatherCondition: string[];
  roadType: string[];
}

export interface ChartData {
  name: string;
  value: number;
  count?: number;
}

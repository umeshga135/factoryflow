export type MachineStatus = "Running" | "Idle" | "Maintenance" | "Error";

export const machineTypes = ["Printing", "Vision System", "Wrapping", "Pick and Place", "Reject System", "AGV", "AS/RS", "Robot Arm"] as const;
export type MachineType = (typeof machineTypes)[number];

export interface Sensor {
  id: string;
  name: string;
  type: "Temperature" | "Pressure" | "Vibration" | "Flow" | "Power";
  value: number;
  unit: string;
  status: "Normal" | "Warning" | "Critical";
  history: { time: string; value: number }[];
}

export interface Machine {
  id: string;
  name: string;
  type: MachineType;
  status: MachineStatus;
  location: string;
  oee: {
    availability: number;
    performance: number;
    quality: number;
    overall: number;
  };
  sensors: Sensor[];
  image: string;
  hmiParameters: {
    speed: number;
    temperature: number;
    pressure: number;
  };
}

export interface Alert {
  id: string;
  machineId: string;
  machineName: string;
  message: string;
  severity: "High" | "Medium" | "Low";
  timestamp: Date;
}

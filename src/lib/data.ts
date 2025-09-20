import { subMinutes, subHours } from 'date-fns';
import { Machine, Alert, Region, Plant } from './types';

const now = new Date();

export const regions: Region[] = [
    { id: 'na', name: 'North America' },
    { id: 'eu', name: 'Europe' },
];

export const plants: Plant[] = [
    { id: 'p1', name: 'Factory Alpha', regionId: 'na' },
    { id: 'p2', name: 'Factory Beta', regionId: 'na' },
    { id: 'p3', name: 'Fabrik Eins', regionId: 'eu' },
];


const generateSensorHistory = (baseValue: number, points: number, variance: number) => {
  return Array.from({ length: points }, (_, i) => ({
    time: subMinutes(now, (points - i) * 5).toISOString(),
    value: parseFloat((baseValue + (Math.random() - 0.5) * variance).toFixed(2)),
  }));
};

export const machines: Machine[] = [
  {
    id: 'm1',
    name: 'Printing Press A1',
    type: 'Printing',
    status: 'Running',
    location: 'Zone 1, Bay 2',
    plantId: 'p1',
    oee: { availability: 0.95, performance: 0.9, quality: 0.99, overall: 0.85 },
    image: 'https://picsum.photos/seed/m-print/600/400',
    hmiParameters: { speed: 120, temperature: 60, pressure: 300 },
    sensors: [
      { id: 's1-1', name: 'Motor Temp', type: 'Temperature', value: 62.5, unit: '°C', status: 'Normal', history: generateSensorHistory(60, 24, 5) },
      { id: 's1-2', name: 'Ink Pressure', type: 'Pressure', value: 305, unit: 'psi', status: 'Normal', history: generateSensorHistory(300, 24, 10) },
      { id: 's1-3', name: 'Vibration', type: 'Vibration', value: 0.15, unit: 'g', status: 'Warning', history: generateSensorHistory(0.1, 24, 0.1) },
    ],
  },
  {
    id: 'm2',
    name: 'Vision System V2',
    type: 'Vision System',
    status: 'Idle',
    location: 'Zone 1, Bay 3',
    plantId: 'p1',
    oee: { availability: 0.99, performance: 0.95, quality: 0.98, overall: 0.92 },
    image: 'https://picsum.photos/seed/m-vision/600/400',
    hmiParameters: { speed: 0, temperature: 35, pressure: 0 },
    sensors: [
      { id: 's2-1', name: 'CPU Temp', type: 'Temperature', value: 38.1, unit: '°C', status: 'Normal', history: generateSensorHistory(35, 24, 5) },
      { id: 's2-2', name: 'Power Draw', type: 'Power', value: 50, unit: 'W', status: 'Normal', history: generateSensorHistory(55, 24, 10) },
    ],
  },
  {
    id: 'm3',
    name: 'Wrapper W-500',
    type: 'Wrapping',
    status: 'Maintenance',
    location: 'Zone 2, Bay 1',
    plantId: 'p2',
    oee: { availability: 0.8, performance: 0.85, quality: 0.95, overall: 0.65 },
    image: 'https://picsum.photos/seed/m-wrap/600/400',
    hmiParameters: { speed: 0, temperature: 40, pressure: 50 },
    sensors: [
      { id: 's3-1', name: 'Heater Temp', type: 'Temperature', value: 42.0, unit: '°C', status: 'Normal', history: generateSensorHistory(40, 24, 2) },
      { id: 's3-2', name: 'Film Tension', type: 'Pressure', value: 48, unit: 'N', status: 'Normal', history: generateSensorHistory(50, 24, 5) },
    ],
  },
  {
    id: 'm4',
    name: 'Robot Arm RA-007',
    type: 'Robot Arm',
    status: 'Error',
    location: 'Zone 3, Assembly',
    plantId: 'p2',
    oee: { availability: 0.98, performance: 0.6, quality: 0.99, overall: 0.58 },
    image: 'https://picsum.photos/seed/m-robot/600/400',
    hmiParameters: { speed: 50, temperature: 75, pressure: 100 },
    sensors: [
      { id: 's4-1', name: 'Joint 3 Temp', type: 'Temperature', value: 85.2, unit: '°C', status: 'Critical', history: generateSensorHistory(70, 24, 20) },
      { id: 's4-2', name: 'Gripper Pressure', type: 'Pressure', value: 95, unit: 'psi', status: 'Warning', history: generateSensorHistory(100, 24, 10) },
      { id: 's4-3', name: 'Axis 1 Vibration', type: 'Vibration', value: 0.8, unit: 'g', status: 'Critical', history: generateSensorHistory(0.2, 24, 0.7) },
    ],
  },
    {
    id: 'm5',
    name: 'AGV Runner 1',
    type: 'AGV',
    status: 'Running',
    location: 'Warehouse A',
    plantId: 'p3',
    oee: { availability: 0.99, performance: 0.92, quality: 1.0, overall: 0.91 },
    image: 'https://picsum.photos/seed/m-agv/600/400',
    hmiParameters: { speed: 5, temperature: 0, pressure: 0 },
    sensors: [
      { id: 's5-1', name: 'Battery Temp', type: 'Temperature', value: 45.0, unit: '°C', status: 'Normal', history: generateSensorHistory(42, 24, 4) },
      { id: 's5-2', name: 'Power Output', type: 'Power', value: 1.2, unit: 'kW', status: 'Normal', history: generateSensorHistory(1.1, 24, 0.2) },
    ],
  },
];

export const alerts: Alert[] = [
  {
    id: 'a1',
    machineId: 'm4',
    machineName: 'Robot Arm RA-007',
    message: 'Joint 3 temperature exceeds critical threshold.',
    severity: 'High',
    timestamp: subMinutes(now, 5),
  },
  {
    id: 'a2',
    machineId: 'm4',
    machineName: 'Robot Arm RA-007',
    message: 'Axis 1 vibration level is critical.',
    severity: 'High',
    timestamp: subMinutes(now, 7),
  },
  {
    id: 'a3',
    machineId: 'm1',
    machineName: 'Printing Press A1',
    message: 'Vibration levels are higher than normal.',
    severity: 'Medium',
    timestamp: subMinutes(now, 30),
  },
  {
    id: 'a4',
    machineId: 'm4',
    machineName: 'Robot Arm RA-007',
    message: 'Gripper pressure is below optimal range.',
    severity: 'Low',
    timestamp: subHours(now, 1),
  },
];

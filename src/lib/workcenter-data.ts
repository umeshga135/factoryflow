
import type { WorkcenterData } from './types';

export const mixerWorkcenterData: WorkcenterData = {
    oeeDay: 79,
    targetVsActual: {
        change: 1724,
        target: 12677,
        actual: 14400,
    },
    workcenterStatus: 'Production',
    partsPerHour: [
        { hour: 1, produced: 13500, target: 13000 },
        { hour: 2, produced: 9000, target: 13000 },
        { hour: 3, produced: 14000, target: 13000 },
        { hour: 4, produced: 8000, target: 13000 },
        { hour: 5, produced: 14500, target: 13000 },
        { hour: 6, produced: 10000, target: 13000 },
        { hour: 7, produced: 12500, target: 13000 },
        { hour: 8, produced: 500, target: 13000 },
    ],
    partsPerDay: [
        { date: '1/13', value: 280000, target: 285000 },
        { date: '1/14', value: 282000, target: 285000 },
        { date: '1/15', value: 279000, target: 285000 },
        { date: '1/16', value: 281000, target: 285000 },
        { date: '1/17', value: 275000, target: 285000 },
        { date: '1/18', value: 278000, target: 285000 },
        { date: '1/19', value: 283000, target: 285000 },
        { date: '1/20', value: 90000, target: 285000 },
    ],
    currentSetup: {
        partNumber: 'Oat Meal',
        operation: 'Mix',
        targetRate: '13000 pcs/hr',
        pcsProduced: 1440,
        pcsScrapped: 0,
    },
    oeeDetails: {
        availability: { actual: '60 min', target: '61 min' },
        quality: { actual: '13981 pcs', target: '14400 pcs' },
        performance: { actual: '14400 pcs', target: '12372 pcs' },
        avgCycleTime: { actual: '227 ms', target: '240 ms' },
    },
    realtimeStatusTimeline: [
        { time: 20, downtime: 10, slow: 5, production: 80, setup: 5 },
        { time: 21, downtime: 15, slow: 10, production: 70, setup: 5 },
        { time: 22, downtime: 5, slow: 5, production: 85, setup: 5 },
        { time: 23, downtime: 20, slow: 15, production: 60, setup: 5 },
        { time: 0, downtime: 10, slow: 20, production: 65, setup: 5 },
        { time: 1, downtime: 5, slow: 10, production: 80, setup: 5 },
        { time: 2, downtime: 25, slow: 5, production: 65, setup: 5 },
        { time: 3, downtime: 10, slow: 15, production: 70, setup: 5 },
        { time: 4, downtime: 12, slow: 8, production: 75, setup: 5 },
        { time: 5, downtime: 8, slow: 12, production: 75, setup: 5 },
        { time: 6, downtime: 18, slow: 7, production: 70, setup: 5 },
        { time: 7, downtime: 10, slow: 5, production: 80, setup: 5 },
    ],
};

export const depositorWorkcenterData: WorkcenterData = {
    oeeDay: 95,
    targetVsActual: {
        change: 3348,
        target: 11628,
        actual: 14976,
    },
    workcenterStatus: 'Production',
    partsPerHour: [
        { hour: 1, produced: 14000, target: 12000 },
        { hour: 2, produced: 11000, target: 12000 },
        { hour: 3, produced: 13000, target: 12000 },
        { hour: 4, produced: 9000, target: 12000 },
        { hour: 5, produced: 15000, target: 12000 },
        { hour: 6, produced: 12000, target: 12000 },
        { hour: 7, produced: 11500, target: 12000 },
        { hour: 8, produced: 1000, target: 12000 },
    ],
    partsPerDay: [
        { date: '1/13', value: 260000, target: 270000 },
        { date: '1/14', value: 265000, target: 270000 },
        { date: '1/15', value: 270000, target: 270000 },
        { date: '1/16', value: 268000, target: 270000 },
        { date: '1/17', value: 272000, target: 270000 },
        { date: '1/18', value: 269000, target: 270000 },
        { date: '1/19', value: 271000, target: 270000 },
        { date: '1/20', value: 95000, target: 270000 },
    ],
    currentSetup: {
        partNumber: 'Oat Meal',
        operation: 'Deposit',
        targetRate: '12000 pcs/hr',
        pcsProduced: 14976,
        pcsScrapped: 344,
    },
    oeeDetails: {
        availability: { actual: '62 min', target: '60 min' },
        quality: { actual: '14632 pcs', target: '14976 pcs' },
        performance: { actual: '14976 pcs', target: '11628 pcs' },
        avgCycleTime: { actual: '240 ms', target: '250 ms' },
    },
    realtimeStatusTimeline: [
        { time: 20, downtime: 5, slow: 2, production: 90, setup: 3 },
        { time: 21, downtime: 10, slow: 8, production: 80, setup: 2 },
        { time: 22, downtime: 2, slow: 3, production: 92, setup: 3 },
        { time: 23, downtime: 15, slow: 10, production: 70, setup: 5 },
        { time: 0, downtime: 8, slow: 15, production: 72, setup: 5 },
        { time: 1, downtime: 3, slow: 5, production: 89, setup: 3 },
        { time: 2, downtime: 20, slow: 10, production: 65, setup: 5 },
        { time: 3, downtime: 8, slow: 12, production: 75, setup: 5 },
        { time: 4, downtime: 10, slow: 6, production: 80, setup: 4 },
        { time: 5, downtime: 6, slow: 10, production: 80, setup: 4 },
        { time: 6, downtime: 15, slow: 5, production: 75, setup: 5 },
        { time: 7, downtime: 8, slow: 3, production: 86, setup: 3 },
    ],
};


export const allWorkcenterData: Record<string, WorkcenterData> = {
    mixer: mixerWorkcenterData,
    depositor: depositorWorkcenterData,
}

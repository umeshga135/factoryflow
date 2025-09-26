
import type { WhiteboardData, HourlyProduction } from './types';

const generateHourlyData = (): HourlyProduction[] => {
  const data: HourlyProduction[] = [];
  let cumulativePlan = 241568;
  let cumulativeActual = 274464;

  for (let i = 8; i >= 1; i--) {
    const plan = Math.floor(Math.random() * (11500 - 7800 + 1)) + 7800;
    const actual = Math.floor(Math.random() * (14700 - 7700 + 1)) + 7700;
    const downMins = Math.floor(Math.random() * 20);
    const scrap = Math.floor(Math.random() * 1200) + 10;
    
    if (i !== 8) {
        cumulativePlan -= plan;
        cumulativeActual -= actual;
    }
    
    data.push({
      hour: { hour: i, plan, actual },
      cumulative: { plan: cumulativePlan, actual: cumulativeActual },
      downMins,
      scrap,
    });
  }

  for (let i = 24; i >= 18; i--) {
    const plan = Math.floor(Math.random() * (11000 - 10000 + 1)) + 10000;
    const actual = Math.floor(Math.random() * (14500 - 8000 + 1)) + 8000;
    const downMins = Math.floor(Math.random() * 20);
    const scrap = Math.floor(Math.random() * 800) + 200;

    cumulativePlan -= plan;
    cumulativeActual -= actual;
    
    data.push({
      hour: { hour: i, plan, actual },
      cumulative: { plan: cumulativePlan, actual: cumulativeActual },
      downMins,
      scrap,
    });
  }

  return data;
};

export const whiteboardData: WhiteboardData = {
    jobNo: 'J140744',
    partNumber: 'Oat Meal',
    status: 'Production',
    hourlyProduction: generateHourlyData().sort((a,b) => {
        const hourA = a.hour.hour > 8 ? a.hour.hour - 24 : a.hour.hour;
        const hourB = b.hour.hour > 8 ? b.hour.hour - 24 : b.hour.hour;
        return hourB - hourA;
    })
};

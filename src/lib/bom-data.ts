
import type { BomItem } from './types';

export const bomData: BomItem = {
    id: 'root',
    description: 'BOM View',
    children: [
        {
            id: 'ele-act-01',
            description: 'VERTICAL ACTUATOR, EA',
            children: [
                {
                    id: '10-520201-labor',
                    description: '10, 520201, WPL Assembly, Labor'
                },
                {
                    id: 'ele-act-01a',
                    description: 'VERTICAL ACTUATOR',
                    quantity: 1.00000000,
                    unit: 'EA',
                    flags: 'U, M, I',
                    children: [
                        {
                            id: '10-520201-labor-2',
                            description: '10, 520201, WPL Assembly, Labor'
                        },
                        {
                            id: 'ele-act-01-blank',
                            description: 'VERTICAL ACTUATOR',
                            quantity: 1.00000000,
                            unit: 'EA',
                            flags: 'U, M, I',
                            children: [
                                {
                                    id: 'ele-con-122',
                                    description: '6 PIN MALE CONNECTOR W/STRAIN RELIEF',
                                    quantity: 1.00000000,
                                    unit: 'EA',
                                    flags: 'U, M, I'
                                },
                                {
                                    id: 'ele-dia-01',
                                    description: 'ACTUATOR WIRING DIAGRAM',
                                    quantity: 1.00000000,
                                    unit: 'EA',
                                    flags: 'U, M, I'
                                },
                            ]
                        },
                        {
                            id: 'ele-con-123',
                            description: '6 PIN FEMALE CONNECTOR W/STRAIN RELIEF',
                            quantity: 1.00000000,
                            unit: 'EA',
                            flags: 'U, M, I'
                        },
                    ]
                }
            ]
        }
    ]
};

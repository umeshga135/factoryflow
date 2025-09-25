
export type Symbol = {
  name: string;
  imageUrl: string;
};

export type SymbolSubCategory = {
  name: string;
  symbols: Symbol[];
};

export const basicElectricalCategories: SymbolSubCategory[] = [
  {
    name: 'Communication',
    symbols: [
      { name: 'Antenna', imageUrl: 'https://picsum.photos/seed/comm-antenna/100/100' },
      { name: 'Coaxial Jack', imageUrl: 'https://picsum.photos/seed/comm-coax/100/100' },
      { name: 'Ethernet Jack', imageUrl: 'https://picsum.photos/seed/comm-ethernet/100/100' },
      { name: 'Telephone Jack', imageUrl: 'https://picsum.photos/seed/comm-phone/100/100' },
      { name: 'Speaker', imageUrl: 'https://picsum.photos/seed/comm-speaker/100/100' },
      { name: 'Microphone', imageUrl: 'https://picsum.photos/seed/comm-mic/100/100' },
    ],
  },
  {
    name: 'Control',
    symbols: [
      { name: 'Integrated Home Controller', imageUrl: 'https://picsum.photos/seed/bec-ihc/100/100' },
      { name: 'Touch Screen', imageUrl: 'https://picsum.photos/seed/bec-touch/100/100' },
      { name: 'Keypad', imageUrl: 'https://picsum.photos/seed/bec-keypad/100/100' },
      { name: 'Status Indicator - 1', imageUrl: 'https://picsum.photos/seed/bec-si1/100/100' },
      { name: 'Status Indicator - 2', imageUrl: 'https://picsum.photos/seed/bec-si2/100/100' },
      { name: 'Voice Control', imageUrl: 'https://picsum.photos/seed/bec-voice/100/100' },
    ],
  },
  {
    name: 'Lighting',
    symbols: [
      { name: 'Incandescent Lamp', imageUrl: 'https://picsum.photos/seed/light-incandescent/100/100' },
      { name: 'Fluorescent Lamp', imageUrl: 'https://picsum.photos/seed/light-fluorescent/100/100' },
      { name: 'LED Lamp', imageUrl: 'https://picsum.photos/seed/light-led/100/100' },
      { name: 'Light Fixture', imageUrl: 'https://picsum.photos/seed/light-fixture/100/100' },
      { name: 'Recessed Light', imageUrl: 'https://picsum.photos/seed/light-recessed/100/100' },
      { name: 'Exit Sign', imageUrl: 'https://picsum.photos/seed/light-exit/100/100' },
      { name: 'Emergency Light', imageUrl: 'https://picsum.photos/seed/light-emergency/100/100' },
    ],
  },
  {
    name: 'Machines',
    symbols: [
      { name: 'Printing Press', imageUrl: 'https://picsum.photos/seed/m-print/100/100' },
      { name: 'Vision System', imageUrl: 'https://picsum.photos/seed/m-vision/100/100' },
      { name: 'Wrapping Machine', imageUrl: 'https://picsum.photos/seed/m-wrap/100/100' },
      { name: 'AGV', imageUrl: 'https://picsum.photos/seed/m-agv/100/100' },
    ],
  },
  {
    name: 'Sensors',
    symbols: [
      { name: 'Temperature Sensor', imageUrl: 'https://picsum.photos/seed/s-temp/100/100' },
      { name: 'Pressure Sensor', imageUrl: 'https://picsum.photos/seed/s-pressure/100/100' },
      { name: 'Vibration Sensor', imageUrl: 'https://picsum.photos/seed/s-vibration/100/100' },
      { name: 'Flow Sensor', imageUrl: 'https://picsum.photos/seed/s-flow/100/100' },
    ],
  },
  {
    name: 'Robotics',
    symbols: [
        { name: 'Industrial Robot', imageUrl: 'https://picsum.photos/seed/m-robot/100/100' },
        { name: 'Pick and Place', imageUrl: 'https://picsum.photos/seed/m-pick/100/100' },
    ]
  },
  { name: 'Outlets', symbols: [] },
  { name: 'Power Distribution', symbols: [] },
  { name: 'Raceways', symbols: [] },
  { name: 'Schematic Switchboard Met...', symbols: [] },
  { name: 'Schematic Switches', symbols: [] },
  { name: 'Schematics', symbols: [] },
  { name: 'Site Work', symbols: [] },
  { name: 'Surge', symbols: [] },
  { name: 'Switches & Sensors', symbols: [] },
];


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
  { name: 'Lighting', symbols: [] },
  { name: 'Outlets', symbols: [] },
  { name: 'Power Distribution', symbols: [] },
  { name: 'Raceways', symbols: [] },
  { name: 'Schematic Switchboard Met...', symbols: [] },
  { name: 'Schematic Switches', symbols: [] },
  { name: 'Schematics', symbols: [] },
  { name: 'Site Work', symbols: [] },
  { name: 'Surge', symbols: [] },
  { name: 'Switches & Sensors', symbols: [] },
  { name: 'Automobile Electrical', symbols: [] },
  { name: 'Basic Electrical - 1', symbols: [] },
  { name: 'Basic Electrical - 2', symbols: [] },
  { name: 'Basic Electrical - 3', symbols: [] },
];

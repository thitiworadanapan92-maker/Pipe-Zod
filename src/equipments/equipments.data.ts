export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R50 Mirrorless Camera',
    type: 'camera',
    status: 'available',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 2,
    name: 'Dell Latitude 5440 Lab Laptop',
    type: 'laptop',
    status: 'available',
    pricePerDay: 450,
    year: 2567,
  },
  {
    id: 3,
    name: 'DHT22 Temp & Humidity Sensor Kit',
    type: 'sensor',
    status: 'available',
    pricePerDay: 80,
    year: 2565,
  },
  {
    id: 4,
    name: 'Epson EB-X51 3LCD Projector',
    type: 'projector',
    status: 'borrowed',
    pricePerDay: 500,
    year: 2566,
  },
  {
    id: 5,
    name: 'Sony Alpha a6400 Kit',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2567,
  },
  {
    id: 6,
    name: 'ThinkPad E14 Gen 5 Developer Laptop',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 420,
    year: 2565,
  },
  {
    id: 7,
    name: 'Ultrasonic Distance Sensor Module Set',
    type: 'sensor',
    status: 'available',
    pricePerDay: 60,
    year: 2568,
  },
  {
    id: 8,
    name: 'BenQ MW560 WXGA Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 480,
    year: 2566,
  },
  {
    id: 9,
    name: 'Raspberry Pi Camera Module v3',
    type: 'camera',
    status: 'repair',
    pricePerDay: 120,
    year: 2569,
  },
  {
    id: 10,
    name: 'ASUS ExpertBook B1 Lab Notebook',
    type: 'laptop',
    status: 'available',
    pricePerDay: 390,
    year: 2568,
  },
];
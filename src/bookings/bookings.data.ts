export type RoomCode = 'R301' | 'R302' | 'R401' | 'R402';

export interface Booking {
  id: number;
  room: RoomCode;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'Somchai Prasert',
    date: '2026-12-05',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R301',
    bookedBy: 'สมหญิง ใจดี',
    date: '2026-12-05',
    startHour: 13,
    hours: 3,
  },
  {
    id: 3,
    room: 'R302',
    bookedBy: 'Ananya Rattana',
    date: '2026-12-06',
    startHour: 10,
    hours: 2,
  },
  {
    id: 4,
    room: 'R401',
    bookedBy: 'วิชัย รุ่งเรือง',
    date: '2026-12-06',
    startHour: 8,
    hours: 4,
  },
  {
    id: 5,
    room: 'R402',
    bookedBy: 'Nattapong Meekul',
    date: '2026-12-07',
    startHour: 14,
    hours: 2,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'สมชาย ประเสริฐ',
    date: '2026-12-08',
    startHour: 11,
    hours: 1,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'Kamonwan Srisai',
    date: '2026-12-09',
    startHour: 15,
    hours: 2,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'อนัญญา รัตนา',
    date: '2026-12-10',
    startHour: 9,
    hours: 3,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'Pimchanok Wong',
    date: '2026-12-11',
    startHour: 16,
    hours: 2,
  },
  {
    id: 10,
    room: 'R402',
    bookedBy: 'ณัฐพงศ์ มีกุล',
    date: '2026-12-12',
    startHour: 10,
    hours: 1,
  },
];
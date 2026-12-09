export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมูสับไข่ดาว',
    shop: 'ครัวป้าแจ๋ว',
    category: 'rice',
    price: 55,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ข้าวหมูกรอบคั่วพริกเกลือ',
    shop: 'ครัวป้าแจ๋ว',
    category: 'rice',
    price: 65,
    spicyLevel: 2,
  },
  {
    id: 3,
    name: 'ก๋วยเตี๋ยวต้มยำหมูน้ำข้น',
    shop: 'เฮียตี๋ก๋วยเตี๋ยวลูกชิ้น',
    category: 'noodle',
    price: 50,
    spicyLevel: 4,
  },
  {
    id: 4,
    name: 'บะหมี่แห้งหมูแดง',
    shop: 'เฮียตี๋ก๋วยเตี๋ยวลูกชิ้น',
    category: 'noodle',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 5,
    name: 'ชาเย็นนมสด',
    shop: 'มุมกาแฟสด',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'อเมริกาโน่เย็น',
    shop: 'มุมกาแฟสด',
    category: 'drink',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'บัวลอยไข่หวาน',
    shop: 'หวานใจขนมไทย',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'เฉาก๊วยนมสดคาราเมล',
    shop: 'หวานใจขนมไทย',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ข้าวมันไก่ทอดกรอบ',
    shop: 'ข้าวมันไก่โกเหลียง',
    category: 'rice',
    price: 60,
    spicyLevel: 1,
  },
  {
    id: 10,
    name: 'เส้นใหญ่ผัดซีอิ๊วหมู',
    shop: 'ครัวป้าแจ๋ว',
    category: 'noodle',
    price: 55,
    spicyLevel: 1,
  },
];
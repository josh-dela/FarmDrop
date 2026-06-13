import product6 from './product6.jpg';
import product7 from './product7.jpg';
import product9 from './product9.jpg';
import avatar from './avatar.jpg';
import avatar2 from './avatar2.jpg';
import avatar3 from './avatar3.png';
import avatar4 from './avatar4.jpg';

const productImages = [product6, product7, product9];
const avatars = [avatar, avatar2, avatar3, avatar4];

const ghanaLocations = [
  'East Legon, Greater Accra',
  'Dansoman, Greater Accra',
  'Madina, Greater Accra',
  'Tema, Greater Accra',
  'Osu, Greater Accra',
  'Labone, Greater Accra',
  'Spintex, Greater Accra',
  'Achimota, Greater Accra',
  'Cantonments, Greater Accra',
  'Kumasi, Ashanti',
  'Asokwa, Ashanti',
  'Takoradi, Western',
  'Cape Coast, Central',
  'Tamale, Northern',
  'Teshie, Greater Accra',
  'Kasoa, Central',
  'Adenta, Greater Accra',
  'Nungua, Greater Accra',
  'Legon, Greater Accra',
  'Circle, Greater Accra',
];

const produceItems = [
  'Fresh Tomatoes (2kg)',
  'Plantain Bunch',
  'Garden Eggs',
  'Yam Tubers',
  'Palm Oil (1L)',
  'Fresh Okra',
  'Cassava Bundle',
  'Kontomire',
  'Oranges (bag)',
  'Rice (5kg)',
  'Fresh Pepper',
  'Pineapple',
  'Watermelon',
  'Avocado (3pc)',
  'Groundnuts (1kg)',
  'Sweet Potato',
  'Cabbage Head',
  'Carrots (bunch)',
  'Banana Bunch',
  'Smoked Fish',
];

const customerNames = [
  'Kwame Mensah',
  'Ama Serwaa',
  'Kofi Boateng',
  'Akosua Adjei',
  'Yaw Osei',
  'Abena Darko',
  'Kwesi Appiah',
  'Efua Nyarko',
  'Nana Kwarteng',
  'Adwoa Agyeman',
  'Fiifi Annan',
  'Maame Akua',
  'Kojo Sarpong',
  'Linda Owusu',
  'Emmanuel Tetteh',
  'Grace Asante',
  'Samuel Quaye',
  'Patience Mensah',
  'Daniel Adu',
  'Ruth Ofori',
];

const orderStatuses = [
  { Status: 'pending', StatusBg: '#FB9678' },
  { Status: 'complete', StatusBg: '#8BE78B' },
  { Status: 'active', StatusBg: '#03C9D7' },
  { Status: 'canceled', StatusBg: '#FF5C8E' },
];

const customerStatuses = [
  { Status: 'Active', StatusBg: '#8BE78B' },
  { Status: 'Pending', StatusBg: '#FEC90F' },
  { Status: 'Completed', StatusBg: '#8BE78B' },
  { Status: 'Cancel', StatusBg: 'red' },
];

export const ordersData = Array.from({ length: 20 }, (_, i) => {
  const status = orderStatuses[i % orderStatuses.length];
  return {
    OrderID: 10001 + i,
    CustomerName: customerNames[i],
    TotalAmount: parseFloat((25 + ((i * 7.5) % 120)).toFixed(2)),
    OrderItems: produceItems[i],
    Location: ghanaLocations[i],
    Status: status.Status,
    StatusBg: status.StatusBg,
    ProductImage: productImages[i % productImages.length],
  };
});

export const customersData = Array.from({ length: 20 }, (_, i) => {
  const status = customerStatuses[i % customerStatuses.length];
  return {
    SNo: i + 1,
    CustomerID: 2001 + i,
    CustomerName: customerNames[i],
    CustomerImage: avatars[i % avatars.length],
    Status: status.Status,
    StatusBg: status.StatusBg,
    Location: ghanaLocations[i].split(', ')[0],
  };
});

export const inventoryData = [
  { ProductID: 1, ProductName: 'Fresh Tomatoes', Category: 'Vegetables', StockLevel: 8, Unit: 'kg', SoldThisWeek: 42, ReorderLevel: 15, Status: 'low stock', StatusBg: '#FB9678', ProductImage: product6 },
  { ProductID: 2, ProductName: 'Plantain', Category: 'Produce', StockLevel: 55, Unit: 'bunch', SoldThisWeek: 38, ReorderLevel: 20, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product7 },
  { ProductID: 3, ProductName: 'Garden Eggs', Category: 'Vegetables', StockLevel: 5, Unit: 'kg', SoldThisWeek: 29, ReorderLevel: 10, Status: 'critical', StatusBg: '#FF5C8E', ProductImage: product9 },
  { ProductID: 4, ProductName: 'Yam Tubers', Category: 'Tubers', StockLevel: 120, Unit: 'kg', SoldThisWeek: 18, ReorderLevel: 30, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product6 },
  { ProductID: 5, ProductName: 'Palm Oil', Category: 'Groceries', StockLevel: 12, Unit: 'litres', SoldThisWeek: 35, ReorderLevel: 15, Status: 'low stock', StatusBg: '#FB9678', ProductImage: product7 },
  { ProductID: 6, ProductName: 'Fresh Okra', Category: 'Vegetables', StockLevel: 22, Unit: 'kg', SoldThisWeek: 31, ReorderLevel: 12, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product9 },
  { ProductID: 7, ProductName: 'Cassava', Category: 'Tubers', StockLevel: 3, Unit: 'kg', SoldThisWeek: 27, ReorderLevel: 10, Status: 'critical', StatusBg: '#FF5C8E', ProductImage: product6 },
  { ProductID: 8, ProductName: 'Kontomire', Category: 'Leafy Greens', StockLevel: 14, Unit: 'bunch', SoldThisWeek: 24, ReorderLevel: 15, Status: 'low stock', StatusBg: '#FB9678', ProductImage: product7 },
  { ProductID: 9, ProductName: 'Oranges', Category: 'Fruits', StockLevel: 40, Unit: 'bag', SoldThisWeek: 22, ReorderLevel: 10, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product9 },
  { ProductID: 10, ProductName: 'Local Rice', Category: 'Grains', StockLevel: 65, Unit: 'kg', SoldThisWeek: 20, ReorderLevel: 25, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product6 },
  { ProductID: 11, ProductName: 'Fresh Pepper', Category: 'Vegetables', StockLevel: 7, Unit: 'kg', SoldThisWeek: 33, ReorderLevel: 12, Status: 'low stock', StatusBg: '#FB9678', ProductImage: product7 },
  { ProductID: 12, ProductName: 'Pineapple', Category: 'Fruits', StockLevel: 28, Unit: 'pc', SoldThisWeek: 19, ReorderLevel: 10, Status: 'in stock', StatusBg: '#8BE78B', ProductImage: product9 },
];

export const fastMovingProducts = [
  { name: 'Fresh Tomatoes', sold: 42, trend: '+18%', image: product6 },
  { name: 'Plantain', sold: 38, trend: '+12%', image: product7 },
  { name: 'Palm Oil', sold: 35, trend: '+9%', image: product9 },
  { name: 'Fresh Pepper', sold: 33, trend: '+15%', image: product6 },
];

export const restockAlerts = [
  { name: 'Garden Eggs', stock: 5, reorderAt: 10, urgency: 'Critical', image: product9 },
  { name: 'Cassava', stock: 3, reorderAt: 10, urgency: 'Critical', image: product6 },
  { name: 'Fresh Tomatoes', stock: 8, reorderAt: 15, urgency: 'Low', image: product6 },
  { name: 'Palm Oil', stock: 12, reorderAt: 15, urgency: 'Low', image: product7 },
  { name: 'Kontomire', stock: 14, reorderAt: 15, urgency: 'Low', image: product7 },
];

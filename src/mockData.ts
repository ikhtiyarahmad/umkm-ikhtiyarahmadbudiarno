import { Product, Transaction } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Kopi Susu Gula Aren', price: 18000, stock: 50, category: 'Minuman' },
  { id: '2', name: 'Roti Bakar Cokelat', price: 15000, stock: 30, category: 'Makanan' },
  { id: '3', name: 'Teh Tarik', price: 12000, stock: 100, category: 'Minuman' },
  { id: '4', name: 'Nasi Goreng Spesial', price: 25000, stock: 20, category: 'Makanan' },
  { id: '5', name: 'Kentang Goreng', price: 15000, stock: 45, category: 'Snack' },
  { id: '6', name: 'Es Jeruk Segar', price: 10000, stock: 60, category: 'Minuman' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TRX-001',
    date: '2024-04-14T10:30:00Z',
    items: [{ ...MOCK_PRODUCTS[0], quantity: 2 }],
    total: 36000,
    paymentMethod: 'Cash'
  },
  {
    id: 'TRX-002',
    date: '2024-04-14T11:15:00Z',
    items: [{ ...MOCK_PRODUCTS[1], quantity: 1 }, { ...MOCK_PRODUCTS[2], quantity: 1 }],
    total: 27000,
    paymentMethod: 'QRIS'
  }
];

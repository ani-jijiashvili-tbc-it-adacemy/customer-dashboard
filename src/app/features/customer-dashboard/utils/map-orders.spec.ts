import { mapOrders } from './map-orders';
import { Order } from '../models/order.model';
import { describe, it, expect } from 'vitest';

describe('mapOrders', () => {
  it('adds amountLabel annd dateLabel to each order', () => {
    const orders: Order[] = [
      { id: '1', status: "delivered", amount: 45, date: '2026-07-28', items: 3 },
    ]
    const result = mapOrders(orders);
    expect(result[0].amountLabel).toBe('$45')
    expect(result[0].dateLabel).toBe('2026-07-28')
  })
  it("handles missing amount and date without crashing", () => {
    const brokenOrders = [
      { id: '2', status: 'shipped', items: 2 },
    ] as Order[];
    const result = mapOrders(brokenOrders);
    expect(result[0].amountLabel).toBe('$0');
    expect(result[0].dateLabel).toBe('');
  })
  it('falls back to unknown status when status is missing', () => {
    const brokenOrders = [
      { id: '3', amount: 10, date: '2026-06-01', items: 1 },
    ] as Order[];
    const result = mapOrders(brokenOrders);
    expect(result[0].status).toBe('unknown');
  })
  it("sorts orders by date, newest first", () => {
    const orders: Order[] = [
      { id: '1', status: 'delivered', amount: 10, date: '2026-06-01', items: 1 },
      { id: '2', status: 'shipped', amount: 20, date: '2026-07-28', items: 2 },
      { id: '3', status: 'processing', amount: 30, date: '2026-07-10', items: 3 },
    ];
    const result = mapOrders(orders);
    expect(result.map((o) => o.id)).toEqual(['2', '3', '1']);
  })
  it("places orders with missing dates at the end when sorting", () => {
  const orders: Order[] = [
    { id: '1', status: 'delivered', amount: 45, date: '2026-07-28', items: 3 },
    { id: '2', status: 'shipped', amount: 12, items: 2 } as Order,
    { id: '3', status: 'processing', amount: 90, date: '2026-07-10', items: 5 },
  ];
  const result = mapOrders(orders);
  expect(result.map((o) => o.id)).toEqual(['1', '3', '2']);
})
});
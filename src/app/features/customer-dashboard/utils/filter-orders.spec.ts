import { describe, it, expect } from 'vitest';
import { filterOrders } from './filter-orders';
import { DisplayOrder } from '../models/dashboard.model';

describe("filterOrders", () => {
  const orders: DisplayOrder[] = [
    { id: '1', status: 'delivered', amount: 45, date: '2026-07-28', items: 3, amountLabel: '$45', dateLabel: '2026-07-28' },
    { id: '2', status: 'shipped', amount: 12, date: '2026-07-22', items: 2, amountLabel: '$12', dateLabel: '2026-07-22' },
  ]
  it('returns all orders when term is empty', () => {
    const result = filterOrders(orders, '');
    expect(result.length).toBe(2);
  })

  it("filters by status", () => {
    const result = filterOrders(orders, 'delivered');
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('1');
  })
  it("filters by id", () => {
    const result = filterOrders(orders, '2');
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('2');
  })

  it("is case-insensitive", () => {
    const result = filterOrders(orders, 'DELIVERED');
    expect(result.length).toBe(1)
  })


  
  it('returns empty array when nothing matches', () => {
    const result = filterOrders(orders, 'cancelled');
    expect(result.length).toBe(0)
  });
});
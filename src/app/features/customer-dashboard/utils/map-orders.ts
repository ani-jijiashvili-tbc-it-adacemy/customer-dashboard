import { DisplayOrder } from "../models/dashboard.model";
import { Order } from "../models/order.model";

export function mapOrders(orders:Order[]):DisplayOrder[]{
    const mapped= orders.map((order) => {
    const amount = order.amount ?? 0;
    const date = order.date ?? '';
const status = order.status ?? 'unknown';

    return {
      ...order,
      amount,
      date,
      status,
      amountLabel: `$${amount}`,
      dateLabel: date.trim(),
    };
  })

  
    return mapped.sort((a, b) => {
    const timeA = new Date(a.date).getTime();
    const timeB = new Date(b.date).getTime();
    const safeA = Number.isNaN(timeA) ? -Infinity : timeA;
    const safeB = Number.isNaN(timeB) ? -Infinity : timeB;
    return safeB - safeA;
  })
}
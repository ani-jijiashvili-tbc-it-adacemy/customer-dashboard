import { DisplayOrder } from "../models/dashboard.model";
import { Order } from "../models/order.model";

export function mapOrders(orders:Order[]):DisplayOrder[]{
    return orders.map((order) => {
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
  });
}
import { Order } from './order.model';

export interface DisplayOrder extends Order {
  amountLabel: string
  dateLabel: string
}
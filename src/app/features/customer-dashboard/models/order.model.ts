export type OrderStatus = "delivered" | "shipped"| "processing" | "cancelled"

export interface Order {
  id: string
  status: OrderStatus
  amount: number,
  date: string,
  items: number
}

export interface OrderHistoryResponse {
  customerId: string;
  orders: Order[];
}

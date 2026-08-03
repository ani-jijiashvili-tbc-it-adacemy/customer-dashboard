import { DisplayOrder } from "../models/dashboard.model";
import { Order } from "../models/order.model";

export function mapOrders(orders:Order[]):DisplayOrder[]{
    return orders.map((order)=>({
        ...order, 
        amountLabel:`$${order.amount}`, 
        dateLabel:order.date.trim()
    }))
}
import { DisplayOrder } from "../models/dashboard.model";

export function filterOrders(orders:DisplayOrder[], term:string):DisplayOrder[]{
    const search = term.toLocaleLowerCase().trim()
    if(!search){
        return orders
    }
    return orders.filter((order)=>{
        const status = order.status.toLocaleLowerCase()
        const id = order.id.toLocaleLowerCase()
        return status.includes(search)|| id.includes(search)
    })
}
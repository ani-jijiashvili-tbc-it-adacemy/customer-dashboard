import { DashboardState } from "../models/dashboard.model";

export const initialState:DashboardState={
    profile:null, 
    profileLoading:false, 
    profileError:null, 
    allOrders:[],
    orders:[], 
    ordersLoading:false,
    ordersError:null, 
    pagination:{
        page:1, 
        pageSize:5, 
        totalItems:0
    }

}
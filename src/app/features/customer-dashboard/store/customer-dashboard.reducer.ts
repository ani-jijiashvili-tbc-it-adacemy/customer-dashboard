import { createReducer, on } from "@ngrx/store";
import { DashboardState } from "../models/dashboard.model";
import { DashboardActions } from "./customer-dashboard.actions";
import { initialState } from "./customer-dashboard.state";


export const dashboardReducer=createReducer(
    initialState, 
    on(DashboardActions.loadDashboard, (state)=>({
        ...state, 
        profileLoading:true, 
        ordersLoading:true,
        profileError:null, 
        ordersError:null

    })),
    on(DashboardActions.loadProfileSuccess, (state, {profile})=>({
        ...state, 
        profile, 
        profileLoading:false, 
    })), 
    on(DashboardActions.loadProfileFailure,(state, {error})=>({
        ...state, 
        profileLoading:false, 
        profileError:error
    })), 
    on(DashboardActions.loadOrdersSuccess, (state, {orders})=>({
        ...state, 
        orders:orders.orders.map((order)=>({
            ...order, 
            amountLabel:`${order.amount}$`, 
            dateLabel:order.date
        })), 
        ordersLoading:false, 
        pagination:{...state.pagination, totalItems:orders.orders.length}
    })),
    on(DashboardActions.loadOrdersFailure, (state, {error})=>({
        ...state, 
        ordersLoading:false, 
        ordersError:error
    }))


)
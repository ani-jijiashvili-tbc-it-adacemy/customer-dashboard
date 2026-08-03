import { createFeatureSelector, createSelector } from "@ngrx/store";
import { DashboardState } from "../models/dashboard.model";

export const selectDashboardState=createFeatureSelector<DashboardState>('dashboard')
export const selectProfile=createSelector(
    selectDashboardState,
    (state)=>state.profile
)
export const selectProfileLoading=createSelector(
    selectDashboardState,
    (state)=>state.profileLoading
)
export const selectProfileError=createSelector(
    selectDashboardState,
    (state)=>state.profileError

)
export const selectOrders=createSelector(selectDashboardState, 
    (state)=>state.orders
)
export const selectOrdersLoading=createSelector(
    selectDashboardState,
    (state)=>state.ordersLoading
)
export const selectOrdersError=createSelector(
    selectDashboardState,
    (state)=>state.ordersError

)
export const selectPagination=createSelector(
    selectDashboardState, 
    (state)=>state.pagination
)
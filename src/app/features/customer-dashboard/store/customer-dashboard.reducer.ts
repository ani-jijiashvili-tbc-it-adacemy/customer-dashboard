import { createReducer, on } from '@ngrx/store';
import { DashboardState } from '../models/dashboard.model';
import { DashboardActions } from './customer-dashboard.actions';
import { initialState } from './customer-dashboard.state';
import { mapOrders } from '../utils/map-orders';
import { filterOrders } from '../utils/filter-orders';

export const dashboardReducer = createReducer(
  initialState,
  on(DashboardActions.loadDashboard, (state) => ({
    ...state,
    profileLoading: true,
    ordersLoading: true,
    profileError: null,
    ordersError: null,
  })),
  on(DashboardActions.loadProfileSuccess, (state, { profile }) => ({
    ...state,
    profile,
    profileLoading: false,
  })),
  on(DashboardActions.loadProfileFailure, (state, { error }) => ({
    ...state,
    profileLoading: false,
    profileError: error,
  })),
  on(DashboardActions.loadOrdersSuccess, (state, { orders }) => {
    const mapped = mapOrders(orders.orders);
    return {
      ...state,
      allOrders: mapped,
      orders: mapped,
      ordersLoading: false,
      pagination: { ...state.pagination, totalItems: mapped.length },
    };
  }),
  on(DashboardActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    ordersLoading: false,
    ordersError: error,
  })),
  on(DashboardActions.changePage, (state, { page }) => ({
    ...state,
    pagination: { ...state.pagination, page },
  })),
  on(DashboardActions.searchOrders, (state, { term }) => {
    const filtered = filterOrders(state.allOrders, term);
    return {
      ...state,
      orders: filtered,
      pagination: { ...state.pagination, page: 1, totalItems: filtered.length },
    };
  }),
  on(DashboardActions.retryProfile, (state) => ({
    ...state,
    profileLoading: true,
    profileError: null,
  })),
  on(DashboardActions.retryOrders, (state) => ({
    ...state,
    ordersLoading: true,
    ordersError: null,
  })),
);

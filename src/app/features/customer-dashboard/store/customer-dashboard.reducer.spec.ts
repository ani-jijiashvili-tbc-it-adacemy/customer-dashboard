import { describe, it, expect } from 'vitest';
import { dashboardReducer } from './customer-dashboard.reducer';
import { initialState } from './customer-dashboard.state';
import { DashboardActions } from './customer-dashboard.actions';
import { ApiError } from '../../../core/model/api-error.model';

describe("dashboardReducer", () => {
  it('set both loading flags true on loaddashboard', () => {
    const state = dashboardReducer(initialState, DashboardActions.loadDashboard())
    expect(state.profileLoading).toBe(true);
    expect(state.ordersLoading).toBe(true);
  })
  it('keeps orders state untouched when profile fails (partial failure)', () => {
    const loadedState = dashboardReducer(
      initialState,
      DashboardActions.loadOrdersSuccess({
        orders: { customerId: '1', orders: [{ id: '1', status: 'delivered', amount: 45, date: '2026-07-28', items: 3 }] },
      })
    )

    const error: ApiError = { message: "failed", status: 500, source: "user-profile " }
    const state = dashboardReducer(loadedState, DashboardActions.loadProfileFailure({ error }))
    expect(state.profileError).toEqual(error);
    expect(state.profileLoading).toBe(false);
    expect(state.orders.length).toBe(1);
    expect(state.ordersError).toBeNull();
  });

  it('keeps profile state untouched when orders fail (partial failure)', () => {
    const loadedState = dashboardReducer(
      initialState,
      DashboardActions.loadProfileSuccess({
        profile: { id: '1', firstName: 'Ani', lastName: 'J', email: 'anuki@a.com', phone: '123', city: 'Tbilisi' },
      })
    );

    const error: ApiError = { message: "failed", status: 500, source: 'order-history' };
    const state = dashboardReducer(loadedState, DashboardActions.loadOrdersFailure({ error }));
    expect(state.ordersError).toEqual(error);
    expect(state.ordersLoading).toBe(false);
    expect(state.profile).not.toBeNull();
    expect(state.profileError).toBeNull();
  })
  it('resets to page 1 when search term change', () => {
    const loadedState = dashboardReducer(
      initialState,
      DashboardActions.loadOrdersSuccess({
        orders: {
          customerId: '1',
          orders: [
            { id: '1', status: 'delivered', amount: 45, date: '2026-07-28', items: 3 },
            { id: '2', status: 'shipped', amount: 12, date: '2026-07-22', items: 2 },
          ],
        },
      })
    )
    const pagedState = dashboardReducer(loadedState, DashboardActions.changePage({ page: 2 }))
    const filteredState = dashboardReducer(pagedState, DashboardActions.searchOrders({ term: "shipped" }));
    expect(filteredState.pagination.page).toBe(1);
    expect(filteredState.orders.length).toBe(1);
  })
  it("retryOrders does not affect profile state", () => {
     const loadedState = dashboardReducer(
       initialState,
       DashboardActions.loadProfileSuccess({
         profile: { id: '1', firstName: 'Ani', lastName: 'J', email: 'a@a.com', phone: '123', city: 'Tbilisi' },
       })
     )
     const state = dashboardReducer(loadedState, DashboardActions.retryOrders());
     expect(state.profile).not.toBeNull();
     expect(state.profileLoading).toBe(false);
     expect(state.ordersLoading).toBe(true);
   });
});
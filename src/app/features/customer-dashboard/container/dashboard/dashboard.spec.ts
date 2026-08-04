import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Dashboard } from './dashboard';
import { DashboardActions } from '../../store/customer-dashboard.actions';
import {
  selectProfile,
  selectProfileLoading,
  selectProfileError,
  selectOrders,
  selectOrdersLoading,
  selectOrdersError,
  selectPagination,
} from '../../store/customer-dashboard.selectors';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  let store: MockStore;
  const initialSelectors = [
    { selector: selectProfile, value: null },
    { selector: selectProfileLoading, value: false },
    { selector: selectProfileError, value: null },
    { selector: selectOrders, value: [] },
    { selector: selectOrdersLoading, value: false },
    { selector: selectOrdersError, value: null },
    { selector: selectPagination, value: { page: 1, pageSize: 5, totalItems: 0 } },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideMockStore({ selectors: initialSelectors })],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
  });

  it('creates the component', () => {
    expect(component).toBeTruthy();
  });
  it('dispatches loadDashboard on init', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    fixture.detectChanges();
    expect(dispatchSpy).toHaveBeenCalledWith(DashboardActions.loadDashboard());
  });
  it('dispatches changePage when onPageChange is called', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    component.onPageChange(2);
    expect(dispatchSpy).toHaveBeenCalledWith(DashboardActions.changePage({ page: 2 }));
  });

  it('dispatchhes searchorders when onsearch is called', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    component.onSearch('delivered');
    expect(dispatchSpy).toHaveBeenCalledWith(DashboardActions.searchOrders({ term: 'delivered' }));
  });
  it('slices orders correctly for the current page', () => {
    store.overrideSelector(selectOrders, [
      {
        id: '1',
        status: 'delivered',
        amount: 45,
        date: '2026-07-28',
        items: 3,
        amountLabel: '$45',
        dateLabel: '2026-07-28',
      },
      {
        id: '2',
        status: 'shipped',
        amount: 12,
        date: '2026-07-22',
        items: 2,
        amountLabel: '$12',
        dateLabel: '2026-07-22',
      },
      {
        id: '3',
        status: 'processing',
        amount: 90,
        date: '2026-07-20',
        items: 5,
        amountLabel: '$90',
        dateLabel: '2026-07-20',
      },
    ]);
    store.overrideSelector(selectPagination, { page: 1, pageSize: 2, totalItems: 3 });
    store.refreshState();
    fixture.detectChanges();
    expect(component.pagedOrders().length).toBe(2);
    expect(component.pagedOrders()[0].id).toBe('1');
  })
  it("dispatches retryProfile when onRetryProfile is called", () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    component.onRetryProfile();
    expect(dispatchSpy).toHaveBeenCalledWith(DashboardActions.retryProfile());
  });
  it("dispatches retryOrders when onRetryOrders is called", () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    component.onRetryOrders();
    expect(dispatchSpy).toHaveBeenCalledWith(DashboardActions.retryOrders());
  });
});

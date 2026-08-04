import { Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectOrdersError,
  selectOrdersLoading,
  selectOrders,
  selectPagination,
  selectProfile,
  selectProfileError,
  selectProfileLoading,
} from '../../store/customer-dashboard.selectors';
import { DashboardActions } from '../../store/customer-dashboard.actions';
import { Skeleton } from '../../../../shared/ui/skeleton/skeleton';
import { Message } from '../../../../shared/ui/message/message';
import { UserProfile } from '../../components/user-profile/user-profile';
import { OrderSearch } from '../../components/order-search/order-search';
import { OrderList } from '../../components/order-list/order-list';
import { Pagination } from '../../../../shared/ui/pagination/pagination';

@Component({
  selector: 'app-dashboard',
  imports: [Skeleton, Message, UserProfile, OrderSearch, OrderList, Pagination],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private store = inject(Store);
  public profile = this.store.selectSignal(selectProfile);
  public profileLoading = this.store.selectSignal(selectProfileLoading);
  public profileError = this.store.selectSignal(selectProfileError);
  public orders = this.store.selectSignal(selectOrders);
  public ordersLoading = this.store.selectSignal(selectOrdersLoading);
  public ordersError = this.store.selectSignal(selectOrdersError);
  public pagination = this.store.selectSignal(selectPagination);
  public pagedOrders = computed(() => {
    const allOrders = this.orders();
    const { page, pageSize } = this.pagination();
    const start = (page - 1) * pageSize;
    return allOrders.slice(start, start + pageSize);
  });

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.loadDashboard());
  }
  public onPageChange(page: number): void {
    this.store.dispatch(DashboardActions.changePage({ page }));
  }
  public onSearch(term: string): void {
    this.store.dispatch(DashboardActions.searchOrders({ term }));
  }
  public isSearchDisabled = computed(() => {
    return this.ordersLoading() || !!this.ordersError();
  });
  public onRetryProfile(): void {
    this.store.dispatch(DashboardActions.retryProfile());
  }
  public onRetryOrders(): void {
    this.store.dispatch(DashboardActions.retryOrders());
  }
}

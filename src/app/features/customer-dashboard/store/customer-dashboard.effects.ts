import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserProfile } from '../services/user-profile';
import { OrderHistory } from '../services/order-history';
import { DashboardActions } from './customer-dashboard.actions';
import { catchError, map, of, switchMap } from 'rxjs';
import { ApiError } from '../../../core/model/api-error.model';

@Injectable()
export class CustomerDashboardEffects {
  private actions$ = inject(Actions);
  private userProfileService = inject(UserProfile);
  private userHistoryService = inject(OrderHistory);

  loadProfile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadDashboard, DashboardActions.retryProfile),
      switchMap(() =>
        this.userProfileService.getUserProfile().pipe(
          map((profile) => DashboardActions.loadProfileSuccess({ profile })),
          catchError((error: ApiError) => of(DashboardActions.loadProfileFailure({ error }))),
        ),
      ),
    ),
  );
  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadDashboard, DashboardActions.retryOrders),
      switchMap(()=>
    this.userHistoryService.getOrderHistory().pipe(
        map((orders)=>DashboardActions.loadOrdersSuccess({orders})),
        catchError((error:ApiError)=>of(DashboardActions.loadOrdersFailure({error})))
    ))
    ),
  );
}

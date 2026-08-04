import {  createActionGroup, emptyProps, props } from '@ngrx/store';
import { UserProfileData } from '../models/user-profile.model';
import { ApiError } from '../../../core/model/api-error.model';
import { OrderHistoryResponse } from '../models/order.model';

export const DashboardActions = createActionGroup({
  source: 'Dashboard',
  events: {
    'load dashboard': emptyProps(),
    'load profile success': props<{ profile: UserProfileData }>(),
    'load profile failure': props<{ error: ApiError }>(),
    'load orders success': props<{ orders: OrderHistoryResponse }>(),
    'load orders failure': props<{ error: ApiError }>(),
    'change page': props<{ page: number }>(),
    'search orders': props<{ term: string }>(),
    'retry profile': emptyProps(),
    'retry orders': emptyProps(),
  },
});

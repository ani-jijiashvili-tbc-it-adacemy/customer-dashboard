import { ApiError } from '../../../core/model/api-error.model';
import { PaginationState } from '../../../shared/models/pagination.model';
import { UserProfile } from '../services/user-profile';
import { Order } from './order.model';
import { UserProfileData } from './user-profile.model';

export interface DisplayOrder extends Order {
  amountLabel: string;
  dateLabel: string;
}
export interface DashboardState {
  profile: UserProfileData | null;
  profileLoading: boolean;
  profileError: ApiError | null;
  allOrders: DisplayOrder[];
  orders: DisplayOrder[];
  ordersLoading: boolean;
  ordersError: ApiError | null;
  pagination: PaginationState;
}

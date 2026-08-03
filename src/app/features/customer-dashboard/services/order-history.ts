import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { OrderHistoryResponse } from '../models/order.model';
import { API_ENDPOINTS } from '../../../core/config/api-endpoints.config';
import { withRetry } from '../../../core/utils/with-retry.util';
import { ApiError } from '../../../core/model/api-error.model';

@Service()
export class OrderHistory {
    private http = inject(HttpClient);

    getOrderHistory():Observable<OrderHistoryResponse>{
        return this.http.get<OrderHistoryResponse>(API_ENDPOINTS.orderHistory).pipe(
            withRetry(), catchError((err)=>{
                const error:ApiError={
                    message:"unable to load order list, please try again later", 
                    status:err.status, 
                    source:"order-history"
                }
                return throwError(()=>error)
            }) 
        )
    }
}

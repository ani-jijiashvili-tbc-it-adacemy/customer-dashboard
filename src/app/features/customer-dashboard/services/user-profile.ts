import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { API_ENDPOINTS } from '../../../core/config/api-endpoints.config';
import { withRetry } from '../../../core/utils/with-retry.util';
import { ApiError } from '../../../core/model/api-error.model';
import { UserProfileData } from '../models/user-profile.model';

@Service()
export class UserProfile {
    private http=inject(HttpClient)
    getUserProfile():Observable<UserProfileData>{
        return this.http.get<UserProfileData>(API_ENDPOINTS.userProfile).pipe(
            withRetry(), 
            catchError((err)=>{
                const error:ApiError={
                    message:"Unable to load information, please try again later",
                    status:err.status,
                    source:'user-profile '
                }
                return throwError(()=>error)
            })
        )
    }
}

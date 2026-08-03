import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        loadChildren:()=>import('./features/customer-dashboard/customer-dashboard.routes').then((m)=>m.CUSTOMER_DASHBOARD_ROUTES)
    }
];

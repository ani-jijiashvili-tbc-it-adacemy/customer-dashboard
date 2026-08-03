import { Component, input } from '@angular/core';
import { DisplayOrder } from '../../models/dashboard.model';

@Component({
  selector: 'app-order-list',
  imports: [],
  templateUrl: './order-list.html',
  styleUrl: './order-list.scss',
})
export class OrderList {
  public orders=input.required<DisplayOrder[]>()
}

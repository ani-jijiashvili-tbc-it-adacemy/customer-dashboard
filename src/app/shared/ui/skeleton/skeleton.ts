import { Component, computed, input, Signal } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  imports: [],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.scss',
})
export class Skeleton {
  public lines=input<number>(3)
  public items:Signal<number[]>=computed(()=>Array(this.lines()))
}

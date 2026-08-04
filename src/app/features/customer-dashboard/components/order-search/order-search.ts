import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { sanitizeSearchInput } from '../../../../shared/utils/sanitize-search-input.util';

@Component({
  selector: 'app-order-search',
  imports: [ReactiveFormsModule],
  templateUrl: './order-search.html',
  styleUrl: './order-search.scss',
})
export class OrderSearch {
  public searchControl = new FormControl('', { nonNullable: true });
  public search = output<string>();
  public disabled = input(false);
  public hasValue = signal(false);

  constructor() {
    effect(() => {
      if (this.disabled()) {
        this.searchControl.disable();
      } else {
        this.searchControl.enable();
      }
    });
  }

  public onSearch(): void {
    const value = this.searchControl.value;
    const clean = sanitizeSearchInput(value);
    this.search.emit(clean);
  }
  public onInputChange():void{
    this.hasValue.set(this.searchControl.value.length>0)
  }
  public onClear():void{
    this.searchControl.setValue("")
    this.hasValue.set(false)
    this.search.emit("")
  }
  public onFormSubmit(event: Event): void {
  event.preventDefault();
  this.onSearch();
}
}

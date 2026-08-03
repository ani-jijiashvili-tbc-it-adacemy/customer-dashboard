import { Component, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { sanitizeSearchInput } from '../../../../shared/utils/sanitize-search-input.util';

@Component({
  selector: 'app-order-search',
  imports: [ReactiveFormsModule],
  templateUrl: './order-search.html',
  styleUrl: './order-search.scss',
})
export class OrderSearch {
  public searchControl = new FormControl('', { nonNullable: true })
  public search = output<string>()
  
  public onSearch(): void {
    const value = this.searchControl.value;
    const clean = sanitizeSearchInput(value);
    this.search.emit(clean);
}
}
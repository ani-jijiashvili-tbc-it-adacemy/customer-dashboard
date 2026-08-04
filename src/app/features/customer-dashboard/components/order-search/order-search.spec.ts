import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderSearch } from './order-search';

describe("OrderSearch", () => {
  let component: OrderSearch
  let fixture: ComponentFixture<OrderSearch>
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderSearch]
    }).compileComponents()

    fixture = TestBed.createComponent(OrderSearch)
    component = fixture.componentInstance
    fixture.detectChanges()
  })




  it("creates the component", () => {
    expect(component).toBeTruthy();
  })
  it('emits sanitized search term on search', () => {
    let emitted = '';
    component.search.subscribe((value: string) => (emitted = value));
    component.searchControl.setValue('<script>alert(1)</script>');
    component.onSearch();
    expect(emitted).toBe('scriptalert(1)/script');
  })

  it("emits empty string on clear", () => {
    let emitted = '';
    component.search.subscribe((value: string) => (emitted = value));
    component.searchControl.setValue('delivered');
    component.onClear();
    expect(emitted).toBe('');
    expect(component.searchControl.value).toBe('');
  });
  it("triggers search on form submit (Enter key)", () => {
  let emitted = '';
  component.search.subscribe((value: string) => (emitted = value));
  component.searchControl.setValue('shipped');
  const form = fixture.nativeElement.querySelector('form');
  form.dispatchEvent(new Event('submit', { cancelable: true }));
  expect(emitted).toBe('shipped');
})
});
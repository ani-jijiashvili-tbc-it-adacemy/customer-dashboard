import { Component, signal } from '@angular/core';
import { Skeleton } from './shared/ui/skeleton/skeleton';

@Component({
  selector: 'app-root',
  imports: [Skeleton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('customer-dashboard');
}

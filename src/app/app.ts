import { Component, signal } from '@angular/core';
import { Skeleton } from './shared/ui/skeleton/skeleton';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('customer-dashboard');
}

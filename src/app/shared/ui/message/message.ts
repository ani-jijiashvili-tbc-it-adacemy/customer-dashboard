import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.html',
  styleUrl: './message.scss',
})
export class Message {
  public text = input.required<string>()
  public type=input<'error'| 'info'>('info')
  public scssClass=computed(()=>`message message--${this.type()}`)
}

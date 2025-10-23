import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input({
    alias: 'child',
    required: true,
    transform: (response: string) => {
      return response.toUpperCase();
    },
  })
  dataFromParent!: string;

  dataFromChild = 'Hello From Child';

  @Output('route') valueChange = new EventEmitter();

  sendDataToParent(): void {
    this.valueChange.emit(this.dataFromChild);
  }
  notifyParent(): void {}
}

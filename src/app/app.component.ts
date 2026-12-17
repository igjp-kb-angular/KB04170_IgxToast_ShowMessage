import { Component } from '@angular/core';
import { IgxToastComponent } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  onClick(toast: IgxToastComponent): void {
    toast.show('カスタムメッセージ');
  }
}

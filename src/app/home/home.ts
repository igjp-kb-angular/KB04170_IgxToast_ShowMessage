import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxToastComponent } from '@infragistics/igniteui-angular/toast';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxToastComponent, IgxButtonDirective],
})
export class Home {
  protected onClick(toast: IgxToastComponent): void {
    toast.open('カスタムメッセージ');
  }
}

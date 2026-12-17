import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal([
    { Code: '13000', Prefecture: '東京都', Population: { Total: 13515271, Men: 6666690, Female: 6848581 } },
    { Code: '14000', Prefecture: '神奈川県', Population: { Total: 9126214, Men: 4558978, Female: 4567236 } },
    { Code: '11000', Prefecture: '埼玉県', Population: { Total: 7266534, Men: 3628418, Female: 3638116 } },
    { Code: '12000', Prefecture: '千葉県', Population: { Total: 4621965, Men: 2303871, Female: 2318094 } },
  ]);
}

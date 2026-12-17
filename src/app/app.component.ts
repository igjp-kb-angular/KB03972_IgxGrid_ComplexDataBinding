import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb3972-app1';

  public data: any[];

  constructor() {}

  ngOnInit(): void {
    this.data = [
      {
        Code: "13000", Prefecture: "東京都",
        Population: { Total: 13515271, Men: 6666690, Female: 6848581 }
      },
      {
        Code: "14000", Prefecture: "神奈川県",
        Population: { Total: 9126214, Men: 4558978, Female: 4567236 }
      },
      {
        Code: "11000", Prefecture: "埼玉県",
        Population: { Total: 7266534, Men: 3628418, Female: 3638116 }
      },
      {
        Code: "12000", Prefecture: "千葉県",
        Population: { Total: 4621965, Men: 2303871, Female: 2318094 }
      },
    ]
  }
}

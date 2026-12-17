# IgxGrid 子階層のデータをパスを使って列にバインドする

入れ子になったオブジェクトのプロパティを、パス形式で IgxGrid の列にバインドするサンプルです。
都道府県ごとのデータが `Population: { Total, Men, Female }` という子階層を持っていても、列の `field` に `Population.Total` のようにプロパティパスを書くだけで、フラットな表として表示できます。

詳しい解説は、KB 記事「[IgxGrid 子階層のデータをパスを使って列にバインドする](https://kb.jp.infragistics.com/?p=3972)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「人口(総数)」「人口(男)」「人口(女)」の各列の `field` に、`Population.Total`、`Population.Men`、`Population.Female` を指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): 子階層 (`Population`) を持つ都道府県のデータを定義しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。

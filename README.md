# IgxToast: show メソッドを利用して任意のメッセージを表示する。

IgxToast に、任意のメッセージを表示するサンプルです。
IgxToast は、メソッドの引数にメッセージの文字列を渡すと、その文字列をトーストに表示します。
このサンプルでは、ボタンをクリックしたときに、`カスタムメッセージ` という文字列を渡してトーストを表示しています。なお、最新版では、トーストを表示するメソッドの名前が `show` から `open` に変わっています。

詳しい解説は、KB 記事「[IgxToast: show メソッドを利用して任意のメッセージを表示する。](https://kb.jp.infragistics.com/?p=4170)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、`IgxToastComponent` の `open` メソッドにメッセージを渡して呼び出しています。
- [src/app/home/home.html](src/app/home/home.html): ボタンと `<igx-toast>` を配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。

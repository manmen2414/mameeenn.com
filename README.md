# mameeenn.com

[まめーん](https://github.com/manmen2414) のホームページの書き直し版です。\
もともとのリポジトリ: [manmen2414/manmen2414.github.io](https://github.com/manmen2414/manmen2414.github.io)

## 免責事項

当サイトは完全に非営利の個人紹介サイトです。

当サイト内に、他者が権利を保有する画像や文章などの要素が掲載されることがありますが、それらはすべて関連者に帰属します。\
関係者様から許諾を受けたものではありません。

当サイト内に「学園アイドルマスター」等に関連する画像を含むことがありますが、当サイトは非公式であり、該当作品の権利は当作品の各権利者または関連会社に帰属します。

## ライセンス

コード部はMITです。\
**ただし、`public/`フォルダ内はARRとして設定されています。**
該当フォルダ内のリソースにおいては、GitHubの利用規約等によって最低限認められる権利を逸脱した利用を禁じます。

## 開発

Node.js 24以上を要求します。

**セットアップ**

```sh
npm install
```

**開発サーバー**

```sh
npm run dev
```

**ビルド**

```sh
npm run build
```

**静的ファイルビルド**

成果物は`dist/`に出力されます。

```sh
npm run generate
```

## GitHub Pages

`main` ブランチにプッシュすると、GitHub Actionsを使用してビルドとデプロイが行われます。\
リポジトリ設定の`Pages/Build and deployment/Source`を`GitHub Actions`に設定すると、ワークフローがリポジトリのサブパスを自動的に処理します。

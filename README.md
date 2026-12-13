# Astro 基本スターターキット

このプロジェクトは、次のコマンドで作った Astro の基本テンプレートです。

```sh
npm create astro@latest -- --template basics
```

## ディレクトリ構成

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

フォルダの役割は [Astro のプロジェクト構成](https://docs.astro.build/ja/basics/project-structure/) を参照してください。

## コマンド

コマンドは、プロジェクトのルートで実行します。

| コマンド | 動作 |
| :-- | :-- |
| `npm install` | 依存パッケージをインストールする |
| `npm run dev` | 開発サーバーを `localhost:4321` で起動する |
| `npm run build` | 本番用のファイルを `./dist/` に出力する |
| `npm run preview` | ビルド結果を公開前にローカルで確認する |
| `npm run astro ...` | `astro add` や `astro check` などの CLI を実行する |
| `npm run astro -- --help` | Astro CLI のヘルプを表示する |

## 参考

詳しくは [Astro のドキュメント](https://docs.astro.build/ja/) と [Discord](https://astro.build/chat) を見てください。

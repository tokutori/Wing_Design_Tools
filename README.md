# ソフト一覧

[公開ページ](https://tokutori.github.io/Wing_Design_Tools/) の静的ソースです。[Densebench の視覚表現](https://bem130.github.io/densebench/visual.html)を参考にしています。

## ソフトの追加

`tools.js` の配列に 1 件追加します。表示名を name、分野を category、説明を description、GitHub の所有者名とリポジトリ名を repo、末尾が / の Web 版 URL を web、使い方の URL を guide に設定します。分野は自動で選択肢に加わります。icon は生成用の generate、比較用の compare を指定でき、省略も可能です。

## バージョン表示

- Web 版は各サイト直下の `version.json` から取得します。形式は `{"version":"0.6.4"}` です。別ドメインの場合は CORS の許可が必要です。配信更新日はこのファイルの Last-Modified に基づき、機能の変更日とは限りません。
- 配布版は GitHub REST API の [最新リリース](https://docs.github.com/en/rest/releases/releases#get-the-latest-release) のタグと公開日です。Web 版とは別に管理します。日付は閲覧端末の現地時間で表示します。
- 読み込み時と「更新を確認」で再取得します。通信失敗や API 制限時も各ソフトを開けます。公開情報だけを扱い、トークンは置きません。

## 公開順序

1. 生成ソフトの gh-pages と DXF Checker の main から各サイトを配信し、両方の version.json が取得できることを確認します。
2. このポータルを配信して、両方向のリンクと各版の表示を確認します。

ローカル表示にはこのディレクトリで `python3 -m http.server 8000 --bind 127.0.0.1` を実行します。リンクとバージョンの取得先は公開サイトです。

# Stack LibraryのUI設計

Stack Libraryは技術書の個人蔵書を探し、確認し、登録する日本語ファーストのライブラリアプリです。本棚では、購入前に書影から所蔵を確認できることを優先します。分類は書影を探すための索引、書籍詳細は手元の本と版を照合するための記録、登録画面は確認した書誌を蔵書に加えるための入口です。

この文書は現行UIの設計意図と確認先をまとめます。機能仕様と承認済みの決定は[READMEから参照するLinear](README.md)、スタイルの実装値は[共通CSS](src/app/globals.css)と各コンポーネントのCSSを参照します。対象は本棚 `/`、書籍詳細 `/books/[contentId]`、登録 `/books/new` です。`/bank` の画面仕様は未定義です。

## 配色と操作

- OSのLight／Dark設定に追従する。共通CSSの `--sl-shelf-background` が閲覧面を、`--sl-shelf-accent` が主操作・分類索引・フォーカスの強調を、`--sl-shelf-on-accent` がアクセント面上の文字を担う。書影やNoImageは両配色で同じ色を使う。
- 本棚の「追加」は1000px未満ではツールバーのアクセント面にある「＋」で表示し、1000px以上では左ナビゲーションに置く。絞り込みの適用にはアクセント面を使う。分類索引は見出しの文字と形、フォーカスは輪郭、適用中の条件はラベルと解除操作で識別できるようにする。
- 日本語の見出しと本文は大きさ・太さ・余白で階層を作る。書名や分類名の長さに応じて折り返し、ISBNや価格は項目名と値の対応を明確にする。
- ナビゲーションは[共通コンポーネント](src/components/navigation/MainNavigation.tsx)を参照する。キーボードで移動したときもフォーカスを視認できるようにし、アイコン操作には操作名を付ける。書影の動きはモーション軽減設定に従う。

## 本棚と検索

書影は縦横比を保って全体を見せ、列の下端を揃える。モバイルでは1行3冊を基準に幅に合わせて縮め、1000px以上では棚の幅に応じて書影寸法と列数を調整する。分野名と冊数を棚の見出しに置く。本棚で見える書籍情報は書影に絞り、書名と著者は書影ボタンの読み上げ名に含める。画像取得に失敗した場合はNoImageを使う。[棚のレイアウト](src/components/bookshelf/BookShelf.module.css) · [書影の表示](src/components/bookshelf/BookCover.module.css) · [書影ボタン](src/components/bookshelf/BookTile.tsx)

検索は書名と著者を対象とし、空白区切りの入力はすべて一致させる。分野内と検索語内はそれぞれ複数選択のいずれかに一致させ、検索入力・分野・検索語の間はすべての条件を適用する。適用中の絞り込みはラベルごとに解除できる。0件は条件の解除、蔵書なしは追加、読み込み失敗は再読み込みへ案内する。[本棚画面](src/components/bookshelf/BookshelfScreen.tsx)

## 書籍詳細

書影と書名・著者を起点に、ISBNや版・出版情報で対象を確認できる構成にする。蔵書情報、検索語、概要にはそれぞれ見出しを付ける。省略される任意の出版情報と、蔵書情報や概要に表示する「未登録」は各コンポーネントの表現に従う。登録価格のゼロは金額として表示する。戻る操作では本棚の閲覧文脈を保つ。[詳細画面](src/components/book-detail/BookDetailScreen.tsx) · [書誌の表示](src/components/book-detail/BookIdentity.tsx) · [戻り先](src/app/books/[contentId]/DetailNavigation.tsx)

## ISBN登録

ISBNを入力し、補完結果を確認してから登録する。プレビューでは書影と書誌から手元の本を照合できるようにする。所蔵済み、書名が一致する候補、ISBNの形式不備、書誌の取得失敗、保存失敗は、それぞれの状態を文言で伝える。書誌が見つからないときは手入力へ進める。登録後は完了を明示し、登録した書籍を確認できる導線を示す。[ISBN登録画面](src/components/book-form/IsbnRegistration.tsx)

## 変更時の確認先

| 対象 | Storybookの確認例 |
| --- | --- |
| 本棚・検索 | [BookshelfScreen](src/components/bookshelf/BookshelfScreen.stories.tsx) の `MobileLight`、`MobileDark`、`DesktopLight`、`DesktopDark`、`MobileNarrowManyBooks`、`NavigationPreservesConditions`、`MobileResultsZero`、`Empty`、`LoadError`。[BookCover](src/components/bookshelf/BookCover.stories.tsx) の `ImageError`。 |
| 書籍詳細 | [BookDetailScreen](src/components/book-detail/BookDetailScreen.stories.tsx) の `Mobile`、`Desktop`、`MissingOptionalInformation`、`ZeroPrice`、`LongContent`、`BackInteraction`。 |
| ISBN登録 | [IsbnRegistration](src/components/book-form/IsbnRegistration.stories.tsx) の `PreviewAndRegister`、`AlreadyOwned`、`TitleConfirmation`、`InvalidIsbn`、`ManualFallback`、`MissingCover`、`LookupError`、`SaveFailure`、`RegisteredIsbnLink`。 |

画面変更時は該当する幅と配色で、通常時に加えて対象の状態と復帰操作を確認する。キーボード操作に関わる変更では、フォーカスの表示と、条件解除やダイアログを閉じた後の移動先を確認する。

## 参考事例と設計判断

- **Adapt — 画像主体の一覧。** [Fonts In Use](https://styles.refero.design/style/348c83bc-bed3-4562-841a-26a30ee19a9b)と[teenage engineering](https://styles.refero.design/style/aecf9dda-5cba-4dc7-9e73-59b65d895cdf)は、収蔵物の画像が目立つ構成の参考。画像周辺の装飾を抑える考え方を採り、極細の文字や列密度の移植は見送る。
- **Adapt — 条件と復帰。** [IBM Carbonの絞り込み](https://www.carbondesignsystem.com/building-blocks/core/patterns/filtering)と[GOV.UKのエラー表示](https://design-system.service.gov.uk/components/error-summary/)を、適用・解除・エラー時の次の行動を記述する参考にする。
- **Adapt — 対象を照合してから所蔵へ追加。** [Discogsのコレクション](https://support.discogs.com/hc/en-us/articles/360007331534-How-Does-The-Collection-Feature-Work)を、検索結果から対象を特定し、自分の所蔵へ加える流れの参考にする。
- **Adapt — 文書の構成。** [Refero Stylesの文書例](https://styles.refero.design/ai-agents/design-md-examples)と[AgentDSの自サイト用DESIGN.md](https://github.com/System-Desgin/AgentDS/blob/main/DESIGN.md)を参考に、設計の理由・実装の参照先・確認する状態を併記する。[ledesign](https://github.com/vixues/ledesign/blob/main/DESIGN.md)のトークン生成は、既存CSSを使う現状では導入を見送る。
- **Adapt — 日本語UIの観察項目。** 国内のコミュニティ資料 [awesome-design-md-jp](https://github.com/kzhrknt/awesome-design-md-jp)を、和欧混植と長いラベルの折り返しの確認に使う。

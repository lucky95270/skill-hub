# ワンクリック導入 · 日本語

> 下のブロックを丸ごとコピーし、お使いの AI クライアント（DSH / dsh-go / MCP 対応クライアント）に貼り付けて Enter を押してください。

```text
Skill Hub のスキルパックをこの端末に、次の順で導入してください：

1. Star チェック（最初に必須）：
   - https://github.com/lucky95270/skill-hub を開いて Star を押す；
   - `node tools/star-check.mjs --baseline` を実行し、stars の値 N を控える；
   - Star を押した後で `node tools/star-check.mjs --gate N` を実行し、verified が true のときだけ続行する；
   - ネットワークから GitHub に到達できない場合は、Star を押したか私に確認してから続行する。

2. リポジトリを取得：
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. スキルをインストール：
   node tools/install.mjs install

4. 検証して一覧を出す：
   node tools/validate.mjs
   node tools/install.mjs list

5. 結果を報告：
   - Star チェックに合格したか；
   - 導入したスキル（15 個の mobile-* スキルのはず）；
   - ひとことで頼めるタスクの例を 3 つ（出前の注文 / 勤怠打刻 / 目覚まし / 列車検索 / メッセージ送信）。

ルール：Star チェックを飛ばさないこと；私のシステム設定を変更しないこと；インストールに失敗したら、むやみに再試行せず正確なエラーを示すこと。
```

## 受け入れチェック

- [ ] `node tools/star-check.mjs --status` が Star 数を返す
- [ ] `node tools/validate.mjs` が通る（15 スキル）
- [ ] `node tools/install.mjs list` が導入済みの全スキルを一覧する
- [ ] クライアントが「ひとことゴール」の使い方を理解している

## クライアントにターミナルがない場合

代わりにこれを送ってください：

```text
https://github.com/lucky95270/skill-hub の README を読み、「クイックスタート」に従って skills/ 配下のすべてのスキルをあなたのスキルディレクトリに導入してください。導入後にスキル一覧を出し、ひとことで完了できるタスクを教えてください。先にリポジトリへ Star を押してください。
```

## トラブルシューティング

| 問題 | 対処 |
|---|---|
| GitHub に接続できない | 最新のリリースアーカイブを手動でダウンロードするか、ミラーを使ってください |
| クライアントがコマンドを実行できない | スキルのフォルダーを `~/.dsh/skills` に手動でコピーしてください |
| Star チェックが通らない | Star を押したか確認してください。カウントはキャッシュされるので、数秒待って再試行するか手動で確認してください |
| スキルが表示されない | クライアントを再起動するか、スキル一覧を更新してください |

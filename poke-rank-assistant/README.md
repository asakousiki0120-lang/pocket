# PokéRank Assistant - ポケモンランクマ対戦支援アプリ

世界 1 桁を目指すプレイヤー向けのポケモンランクマ対戦支援 Web アプリです。

## 機能

### 構築モード（Team Builder）
- 6 体（シングル）または 4 体（ダブル）のパーティ入力
- AI による構築診断
  - コンセプトの言語化
  - タイプ相性・役割分析
  - 環境メタ視点での弱点指摘
  - 具体的な改善提案
  - 勝ち筋・ゲームプランの整理

### バトルモード（Battle Assistant）
- シングル・ダブル両対応
- ターンごとの状況入力（手動）
- AI によるリアルタイム思考補助
  - 推奨行動（安定択/リスク択を明示）
  - 相手の型の仮説
  - 勝ち筋・負け筋の分析
  - 次ターン以降のゲームプラン

## AI キャラクター

- **冷静な分析官**: 感情表現は控えめ、結論と理由を簡潔に伝える
- **曖昧さ排除**: 「かもしれない」は禁止。不確実性はパターン分けして提示
- **競技視点**: 世界 1 桁を目指すプレイヤー向けの厳しめ評価

## 技術スタック

- **Frontend**: React + TypeScript (Vite)
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **AI**: ローカル LLM または軽量 API を想定

## プロジェクト構造

```
poke-rank-assistant/
├── src/
│   ├── components/
│   │   ├── TeamBuilder.tsx      # 構築モードコンポーネント
│   │   ├── BattleAssistant.tsx  # バトルモードコンポーネント
│   │   └── PokemonForm.tsx      # ポケモン入力フォーム
│   ├── store/
│   │   ├── teamStore.ts         # パーティ状態管理
│   │   └── battleStore.ts       # バトル状態管理
│   ├── hooks/
│   │   └── useAiAnalysis.ts     # AI 分析フック
│   ├── types/
│   │   └── index.ts             # 型定義
│   ├── prompts/
│   │   └── systemPrompts.ts     # AI システムプロンプト
│   ├── App.tsx                  # メインアプリ
│   ├── main.tsx                 # エントリーポイント
│   └── index.css                # グローバルスタイル
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## セットアップ

### 1. 依存関係のインストール

```bash
cd poke-rank-assistant
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

### 3. ビルド

```bash
npm run build
```

## AI API の設定

デフォルトでは `/api/analyze` エンドポイントにリクエストを送信します。
環境変数 `VITE_AI_API_ENDPOINT` で変更可能です。

`.env` ファイルを作成:

```env
VITE_AI_API_ENDPOINT=https://your-ai-api.com/analyze
```

## AI システムプロンプト

### 構築モード用
`src/prompts/systemPrompts.ts` の `TEAM_BUILDER_SYSTEM_PROMPT` を参照。

### バトルモード用
`src/prompts/systemPrompts.ts` の `BATTLE_ASSISTANT_SYSTEM_PROMPT` を参照。

両プロンプトとも以下の原則に基づいています:

1. **曖昧な表現の禁止**: 「かもしれない」「多分」などは使用しない
2. **根拠の明示**: すべての指摘に具体的な根拠を示す
3. **環境視点**: 現在のランクマ環境を基準に評価
4. **構造化出力**: 見出し・箇条書きで読みやすく
5. **不確実性の扱い**: 情報不足時はパターン分けして提示

## ライセンス

MIT

import React, { useState } from 'react';
import { TeamBuilder } from './components/TeamBuilder';
import { BattleAssistant } from './components/BattleAssistant';

type Mode = 'dashboard' | 'team' | 'battle';

const App: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<Mode>('dashboard');

  const renderContent = () => {
    switch (currentMode) {
      case 'team':
        return <TeamBuilder />;
      case 'battle':
        return <BattleAssistant />;
      default:
        return (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              PokéRank Assistant
            </h1>
            <p className="text-gray-600 mb-8 text-center">
              ポケモンランクマ対戦支援アプリ - 世界 1 桁を目指すプレイヤー向け
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 構築モードカード */}
              <button
                onClick={() => setCurrentMode('team')}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow text-left border-2 border-transparent hover:border-blue-500"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">構築モード</h2>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  パーティを入力して AI に診断させましょう。タイプ相性・役割の穴・環境メタ視点での弱点を指摘し、具体的な改善提案を行います。
                </p>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>✓ 構築コンセプトの言語化</li>
                  <li>✓ タイプ相性・役割分析</li>
                  <li>✓ 環境メタ視点での弱点指摘</li>
                  <li>✓ 具体的な改善提案</li>
                  <li>✓ 勝ち筋・ゲームプランの整理</li>
                </ul>
              </button>

              {/* バトルモードカード */}
              <button
                onClick={() => setCurrentMode('battle')}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow text-left border-2 border-transparent hover:border-green-500"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">バトルモード</h2>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  対戦中の状況を AI に伝えて、リアルタイムで思考補助を受けましょう。冷静な分析官が最適な行動を提案します。
                </p>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>✓ ターンごとの推奨行動</li>
                  <li>✓ 安定択 vs リスク択の明示</li>
                  <li>✓ 相手の型の仮説</li>
                  <li>✓ 勝ち筋・負け筋の分析</li>
                  <li>✓ シングル・ダブル両対応</li>
                </ul>
              </button>
            </div>

            {/* AI キャラクター説明 */}
            <div className="mt-12 bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">AI アシスタントの特徴</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">冷静な分析官</h4>
                  <p className="text-sm text-gray-600">感情表現は控えめ、結論と理由を簡潔に伝えます</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">曖昧さ排除</h4>
                  <p className="text-sm text-gray-600">「かもしれない」は禁止。不確実性はパターン分けして提示</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">競技視点</h4>
                  <p className="text-sm text-gray-600">世界 1 桁を目指すプレイヤー向けの厳しめ評価</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ナビゲーションバー */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setCurrentMode('dashboard')}
                className="text-xl font-bold text-gray-800 hover:text-blue-600"
              >
                🏆 PokéRank Assistant
              </button>
            </div>
            <div className="flex items-center gap-4">
              {currentMode !== 'dashboard' && (
                <button
                  onClick={() => setCurrentMode('dashboard')}
                  className="text-gray-600 hover:text-gray-800 text-sm"
                >
                  ダッシュボードに戻る
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* フッター */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            PokéRank Assistant - ポケモンランクマ対戦支援アプリ
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

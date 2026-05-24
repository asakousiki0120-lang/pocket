import React, { useState } from 'react';
import { useBattleStore } from '../store/battleStore';
import { useAiAnalysis } from '../hooks/useAiAnalysis';

const WEATHER_OPTIONS = [
  { value: 'none', label: 'なし' },
  { value: 'sunny', label: '晴れ' },
  { value: 'rain', label: '雨' },
  { value: 'sandstorm', label: '砂嵐' },
  { value: 'hail', label: '霰' },
  { value: 'snow', label: '雪' },
];

const TERRAIN_OPTIONS = [
  { value: 'none', label: 'なし' },
  { value: 'electric', label: 'エレキフィールド' },
  { value: 'psychic', label: 'サイコフィールド' },
  { value: 'misty', label: 'ミストフィールド' },
  { value: 'grassy', label: 'グラスフィールド' },
];

export const BattleAssistant: React.FC = () => {
  const {
    battleState,
    advice,
    isLoading,
    error,
    setTurn,
    updateMyActive,
    updateMyBack,
    updateOpponentActive,
    addRevealedPokemon,
    setField,
    setLogSummary,
    setRule,
    resetBattle,
    setAdvice,
  } = useBattleStore();
  
  const { analyzeBattle } = useAiAnalysis();
  const [revealedInput, setRevealedInput] = useState('');

  const handleAnalyze = async () => {
    if (!battleState) return;
    
    try {
      const result = await analyzeBattle(battleState);
      setAdvice(result);
    } catch (err) {
      // エラーは useAiAnalysis 側で処理済み
    }
  };

  const handleAddRevealed = () => {
    if (revealedInput.trim()) {
      addRevealedPokemon(revealedInput.trim());
      setRevealedInput('');
    }
  };

  if (!battleState) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">バトルモードを開始します</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setRule('single')}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            シングル開始
          </button>
          <button
            onClick={() => setRule('double')}
            className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            ダブル開始
          </button>
        </div>
      </div>
    );
  }

  const isDouble = battleState.rule === 'double';

  return (
    <div className="max-w-6xl mx-auto">
      {/* ヘッダー */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800">
              {isDouble ? 'ダブルバトル' : 'シングルバトル'} - ターン {battleState.turn}
            </h2>
            <input
              type="number"
              min="1"
              value={battleState.turn}
              onChange={(e) => setTurn(parseInt(e.target.value) || 1)}
              className="w-20 px-3 py-1 border border-gray-300 rounded-md text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetBattle}
              className="px-4 py-2 bg-gray-600 text-white rounded-md text-sm hover:bg-gray-700"
            >
              リセット
            </button>
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700 disabled:opacity-50"
            >
              {isLoading ? '分析中...' : 'AI 分析'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* 自分の場 */}
        <div className="bg-blue-50 rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">自分の場</h3>
          
          {/* アクティブポケモン */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {isDouble ? 'アクティブポケモン（2 体）' : 'アクティブポケモン'}
            </h4>
            {isDouble ? (
              <div className="space-y-3">
                {(battleState.my_side as any).active.map((poke: any, idx: number) => (
                  <div key={idx} className="bg-white rounded p-3">
                    <div className="grid grid-cols-3 gap-2 mb-2">
                      <input
                        type="text"
                        value={poke.name}
                        onChange={(e) => updateMyActive(idx, { name: e.target.value })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="名前"
                      />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={poke.hp_percent}
                        onChange={(e) => updateMyActive(idx, { hp_percent: parseInt(e.target.value) || 0 })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="HP%"
                      />
                      <select
                        value={poke.status}
                        onChange={(e) => updateMyActive(idx, { status: e.target.value })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                      >
                        <option value="none">正常</option>
                        <option value="poison">毒</option>
                        <option value="burn">火傷</option>
                        <option value="paralysis">麻痺</option>
                        <option value="sleep">睡眠</option>
                        <option value="freeze">氷</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded p-3">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={(battleState.my_side as any).active.name}
                    onChange={(e) => updateMyActive(0, { name: e.target.value })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="名前"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={(battleState.my_side as any).active.hp_percent}
                    onChange={(e) => updateMyActive(0, { hp_percent: parseInt(e.target.value) || 0 })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="HP%"
                  />
                  <select
                    value={(battleState.my_side as any).active.status}
                    onChange={(e) => updateMyActive(0, { status: e.target.value })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="none">正常</option>
                    <option value="poison">毒</option>
                    <option value="burn">火傷</option>
                    <option value="paralysis">麻痺</option>
                    <option value="sleep">睡眠</option>
                    <option value="freeze">氷</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 控えポケモン */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">控えポケモン</h4>
            <div className="space-y-2">
              {battleState.my_side.back.slice(0, isDouble ? 4 : 5).map((poke, idx) => (
                <div key={idx} className="bg-white rounded p-2 flex gap-2">
                  <input
                    type="text"
                    value={poke.name}
                    onChange={(e) => updateMyBack(idx, { name: e.target.value })}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="名前"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={poke.hp_percent}
                    onChange={(e) => updateMyBack(idx, { hp_percent: parseInt(e.target.value) || 0 })}
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="HP%"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 相手の場 */}
        <div className="bg-red-50 rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold text-red-800 mb-4">相手の場</h3>
          
          {/* アクティブポケモン */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {isDouble ? 'アクティブポケモン（2 体）' : 'アクティブポケモン'}
            </h4>
            {isDouble ? (
              <div className="space-y-3">
                {(battleState.opponent_side as any).active.map((poke: any, idx: number) => (
                  <div key={idx} className="bg-white rounded p-3">
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={poke.name}
                        onChange={(e) => updateOpponentActive(idx, { name: e.target.value })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="名前"
                      />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={poke.hp_percent}
                        onChange={(e) => updateOpponentActive(idx, { hp_percent: parseInt(e.target.value) || 0 })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="HP%"
                      />
                      <select
                        value={poke.status}
                        onChange={(e) => updateOpponentActive(idx, { status: e.target.value })}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                      >
                        <option value="none">正常</option>
                        <option value="poison">毒</option>
                        <option value="burn">火傷</option>
                        <option value="paralysis">麻痺</option>
                        <option value="sleep">睡眠</option>
                        <option value="freeze">氷</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded p-3">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={(battleState.opponent_side as any).active.name}
                    onChange={(e) => updateOpponentActive(0, { name: e.target.value })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="名前"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={(battleState.opponent_side as any).active.hp_percent}
                    onChange={(e) => updateOpponentActive(0, { hp_percent: parseInt(e.target.value) || 0 })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="HP%"
                  />
                  <select
                    value={(battleState.opponent_side as any).active.status}
                    onChange={(e) => updateOpponentActive(0, { status: e.target.value })}
                    className="px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="none">正常</option>
                    <option value="poison">毒</option>
                    <option value="burn">火傷</option>
                    <option value="paralysis">麻痺</option>
                    <option value="sleep">睡眠</option>
                    <option value="freeze">氷</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 判明済みポケモン */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">判明済みポケモン</h4>
            <div className="flex flex-wrap gap-2 mb-2">
              {battleState.opponent_side.revealed.map((name, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-200 rounded-full text-sm text-gray-700"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={revealedInput}
                onChange={(e) => setRevealedInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddRevealed()}
                className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                placeholder="ポケモン名"
              />
              <button
                onClick={handleAddRevealed}
                className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
              >
                追加
              </button>
            </div>
          </div>

          {/* フィールド状態 */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">フィールド状態</h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-600 mb-1">天候</label>
                <select
                  value={battleState.field.weather}
                  onChange={(e) => setField({ weather: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                >
                  {WEATHER_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">フィールド</label>
                <select
                  value={battleState.field.terrain}
                  onChange={(e) => setField({ terrain: e.target.value })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                >
                  {TERRAIN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ログサマリー */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">ターンログ要約</h3>
        <textarea
          value={battleState.log_summary}
          onChange={(e) => setLogSummary(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="例：1T 目：ガブリアスのステロ、相手はハバタクカミ引き→テツノツツミ"
        />
      </div>

      {/* AI 分析結果 */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800 font-medium">エラー: {error}</p>
        </div>
      )}

      {advice && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">AI 分析結果</h2>
          
          <div className="space-y-6">
            {/* 現状評価 */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                現状評価
              </h3>
              <p className="text-gray-700 whitespace-pre-wrap">{advice.currentSituation}</p>
            </section>

            {/* 推奨行動 */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                推奨行動
              </h3>
              <div className="space-y-4">
                {advice.recommendedActions.map((action, i) => (
                  <div key={i} className={`p-4 rounded-lg ${action.isRisky ? 'bg-orange-50 border border-orange-200' : 'bg-green-50 border border-green-200'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${action.isRisky ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'}`}>
                        {action.isRisky ? 'リスク択' : '安定択'}
                      </span>
                      <strong className="text-gray-800">{action.action}</strong>
                    </div>
                    <div className="space-y-1 text-sm text-gray-700">
                      <p><span className="font-medium">理由:</span> {action.reason}</p>
                      <p><span className="font-medium">想定される相手の応手:</span> {action.expectedOpponentMove}</p>
                      <p><span className="font-medium">勝ち筋・負け筋への影響:</span> {action.impactOnWinCondition}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 相手の型の仮説 */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                相手の型の仮説
              </h3>
              <div className="space-y-2 text-gray-700">
                <div>
                  <p className="font-medium mb-1">持ち物候補:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {advice.opponentSpeculation.itemCandidates.map((item, i) => (
                      <li key={i}>{item.item}: {item.probability}%</li>
                    ))}
                  </ul>
                </div>
                <p><span className="font-medium">性格・努力値傾向:</span> {advice.opponentSpeculation.natureEvTendency}</p>
              </div>
            </section>

            {/* 特にケアすべきこと */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                このターンで特にケアすべきこと
              </h3>
              <p className="text-gray-700 whitespace-pre-wrap">{advice.importantCare}</p>
            </section>

            {/* 次ターン以降のゲームプラン */}
            {advice.nextTurnPlan && (
              <section>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                  次ターン以降の大まかなゲームプラン
                </h3>
                <p className="text-gray-700 whitespace-pre-wrap">{advice.nextTurnPlan}</p>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

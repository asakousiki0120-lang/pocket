import React, { useState } from 'react';
import { useTeamStore } from '../store/teamStore';
import { PokemonForm } from './PokemonForm';
import { useAiAnalysis } from '../hooks/useAiAnalysis';
import { TeamAnalysisResponse } from '../types';

export const TeamBuilder: React.FC = () => {
  const { currentTeam, setPokemon, removePokemon, setTeamName, setRule, saveTeam, clearTeam } = useTeamStore();
  const { analyzeTeam, isLoading, error } = useAiAnalysis();
  const [analysisResult, setAnalysisResult] = useState<TeamAnalysisResponse | null>(null);

  const handleAnalyze = async () => {
    if (!currentTeam) return;
    
    try {
      const result = await analyzeTeam(currentTeam);
      setAnalysisResult(result);
    } catch (err) {
      // エラーは useAiAnalysis 側で処理済み
    }
  };

  if (!currentTeam) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">パーティを読み込んでください</p>
        <button
          onClick={clearTeam}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          新しいパーティを作成
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* ヘッダー */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <input
              type="text"
              value={currentTeam.name}
              onChange={(e) => setTeamName(e.target.value)}
              className="text-xl font-bold text-gray-800 border-b border-gray-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">ルール:</span>
              <select
                value={currentTeam.rule}
                onChange={(e) => setRule(e.target.value as 'single' | 'double')}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="single">シングル</option>
                <option value="double">ダブル</option>
              </select>
            </div>
            <button
              onClick={saveTeam}
              className="px-4 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
            >
              保存
            </button>
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700 disabled:opacity-50"
            >
              {isLoading ? '分析中...' : 'AI 診断'}
            </button>
          </div>
        </div>
      </div>

      {/* ポケモンフォーム */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {currentTeam.pokemon.map((pokemon, index) => (
          <PokemonForm
            key={index}
            index={index}
            pokemon={pokemon}
            onUpdate={setPokemon}
            onRemove={removePokemon}
          />
        ))}
      </div>

      {/* AI 診断結果 */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800 font-medium">エラー: {error}</p>
        </div>
      )}

      {analysisResult && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">AI 診断結果</h2>
          
          <div className="space-y-6">
            {/* コンセプト */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                1. 構築のコンセプト要約
              </h3>
              <p className="text-gray-700 whitespace-pre-wrap">{analysisResult.concept}</p>
            </section>

            {/* 強み */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                2. 強み
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {analysisResult.strengths.map((strength, i) => (
                  <li key={i}>{strength}</li>
                ))}
              </ul>
            </section>

            {/* 弱み */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                3. 弱み（環境メタ視点を含む）
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {analysisResult.weaknesses.map((weakness, i) => (
                  <li key={i}>{weakness}</li>
                ))}
              </ul>
            </section>

            {/* 改善提案 */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                4. 具体的な改善提案
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {analysisResult.improvements.map((improvement, i) => (
                  <li key={i}>{improvement}</li>
                ))}
              </ul>
            </section>

            {/* ゲームプラン */}
            <section>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                5. 想定される勝ち筋・ゲームプラン
              </h3>
              <p className="text-gray-700 whitespace-pre-wrap">{analysisResult.gamePlan}</p>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

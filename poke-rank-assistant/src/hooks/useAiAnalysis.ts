import { useState, useCallback } from 'react';
import { AiMode, TeamData, BattleState, TeamAnalysisResponse, BattleAdviceResponse } from '../types';
import { TEAM_BUILDER_SYSTEM_PROMPT, BATTLE_ASSISTANT_SYSTEM_PROMPT } from '../prompts/systemPrompts';

interface UseAiAnalysisReturn {
  isLoading: boolean;
  error: string | null;
  analyzeTeam: (team: TeamData) => Promise<TeamAnalysisResponse>;
  analyzeBattle: (battleState: BattleState) => Promise<BattleAdviceResponse>;
}

// API エンドポイントの設定（環境変数で切り替え可能に）
declare const VITE_AI_API_ENDPOINT: string | undefined;
const API_ENDPOINT = typeof VITE_AI_API_ENDPOINT !== 'undefined' ? VITE_AI_API_ENDPOINT : '/api/analyze';

/**
 * AI 分析を行うカスタムフック
 * 
 * 構築モードとバトルモードの両方に対応
 * 実際の API 呼び出しは、バックエンドの実装に合わせて調整してください
 */
export const useAiAnalysis = (): UseAiAnalysisReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * テキストから構造化されたレスポンスをパースする
   * AI が出力フォーマットに従わない場合のためのフォールバック
   */
  const parseResponse = <T,>(text: string): T => {
    try {
      // JSON としてパースを試みる
      return JSON.parse(text) as T;
    } catch {
      // JSON でない場合は、テキストをそのまま返す（フロント側で表示用に処理）
      return text as unknown as T;
    }
  };

  /**
   * 構築の分析をリクエストする
   */
  const analyzeTeam = useCallback(async (team: TeamData): Promise<TeamAnalysisResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      // ポケモンデータを整形
      const formattedTeam = team.pokemon
        .filter(p => p.name !== '')
        .map(p => ({
          name: p.name,
          nature: p.nature || '未設定',
          ability: p.ability || '未設定',
          item: p.item || '未設定',
          evs: p.evs,
          moves: p.moves.filter(m => m !== ''),
          role: p.role || '未設定',
          teraType: p.teraType || '未設定',
        }));

      // AI への入力データ作成
      const requestData = {
        mode: 'team' as AiMode,
        systemPrompt: TEAM_BUILDER_SYSTEM_PROMPT,
        userMessage: `以下のポケモンパーティを分析してください：

ルール: ${team.rule === 'single' ? 'シングル' : 'ダブル'}
パーティ名: ${team.name}

【パーティ構成】
${formattedTeam.map((p, i) => `
${i + 1}. ${p.name}
   - 性格: ${p.nature}
   - 特性: ${p.ability}
   - 持ち物: ${p.item}
   - 努力値: H${p.evs.hp}/A${p.evs.atk}/B${p.evs.def}/C${p.evs.spa}/D${p.evs.spd}/S${p.evs.spe}
   - 技: ${p.moves.join(', ') || '未設定'}
   - 役割: ${p.role}
   - テラスタル: ${p.teraType}
`).join('\n')}

上記の構築について、競技環境視点で厳しめに診断してください。`,
      };

      // API 呼び出し（実際の実装に合わせて調整）
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`API エラー: ${response.status}`);
      }

      const data = await response.json();
      
      // レスポンスをパースして返却
      const analysisResult = parseResponse<TeamAnalysisResponse>(data.analysis);
      
      return analysisResult;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '不明なエラーが発生しました';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * バトル状況の分析をリクエストする
   */
  const analyzeBattle = useCallback(async (battleState: BattleState): Promise<BattleAdviceResponse> => {
    setIsLoading(true);
    setError(null);

    try {
      // AI への入力データ作成（JSON 形式）
      const requestData = {
        mode: 'battle' as AiMode,
        systemPrompt: BATTLE_ASSISTANT_SYSTEM_PROMPT,
        userMessage: JSON.stringify(battleState, null, 2),
      };

      // API 呼び出し（実際の実装に合わせて調整）
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`API エラー: ${response.status}`);
      }

      const data = await response.json();
      
      // レスポンスをパースして返却
      const adviceResult = parseResponse<BattleAdviceResponse>(data.advice);
      
      return adviceResult;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '不明なエラーが発生しました';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    analyzeTeam,
    analyzeBattle,
  };
};

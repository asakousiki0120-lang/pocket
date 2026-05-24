// ポケモン個体データ
export interface Pokemon {
  name: string;
  nature?: string;
  ability?: string;
  item?: string;
  evs: {
    hp: number;
    atk: number;
    def: number;
    spa: number;
    spd: number;
    spe: number;
  };
  moves: string[];
  role?: string;
  teraType?: string;
}

// パーティデータ（シングル用）
export interface TeamData {
  id: string;
  name: string;
  rule: 'single' | 'double';
  pokemon: Pokemon[];
  createdAt: Date;
  updatedAt: Date;
}

// バトル状態（シングル用）
export interface BattleStateSingle {
  mode: 'battle';
  rule: 'single';
  turn: number;
  my_side: {
    active: { name: string; hp_percent: number; status: string };
    back: { name: string; hp_percent: number }[];
  };
  opponent_side: {
    active: { name: string; hp_percent: number; status: string };
    revealed: string[];
  };
  field: {
    weather: string;
    terrain: string;
    screens: {
      my: string[];
      opponent: string[];
    };
  };
  log_summary: string;
}

// バトル状態（ダブル用）
export interface BattleStateDouble {
  mode: 'battle';
  rule: 'double';
  turn: number;
  my_side: {
    active: { name: string; hp_percent: number; status: string }[];
    back: { name: string; hp_percent: number }[];
  };
  opponent_side: {
    active: { name: string; hp_percent: number; status: string }[];
    revealed: string[];
  };
  field: {
    weather: string;
    terrain: string;
    screens: {
      my: string[];
      opponent: string[];
    };
  };
  log_summary: string;
}

export type BattleState = BattleStateSingle | BattleStateDouble;

// AIレスポンス（構築モード）
export interface TeamAnalysisResponse {
  concept: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  gamePlan: string;
}

// AIレスポンス（バトルモード）
export interface BattleAdviceResponse {
  currentSituation: string;
  recommendedActions: {
    action: string;
    reason: string;
    expectedOpponentMove: string;
    impactOnWinCondition: string;
    isRisky: boolean;
  }[];
  opponentSpeculation: {
    itemCandidates: { item: string; probability: number }[];
    natureEvTendency: string;
  };
  importantCare: string;
  nextTurnPlan?: string; // ダブル用のみ
}

export type AiMode = 'team' | 'battle';

export interface AiRequest {
  mode: AiMode;
  data: TeamData | BattleState;
}

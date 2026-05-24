import { create } from 'zustand';
import { BattleState, BattleAdviceResponse } from '../types';

interface BattleStateStore {
  battleState: BattleState | null;
  advice: BattleAdviceResponse | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setTurn: (turn: number) => void;
  updateMyActive: (index: number, data: { name?: string; hp_percent?: number; status?: string }) => void;
  updateMyBack: (index: number, data: { name?: string; hp_percent?: number }) => void;
  updateOpponentActive: (index: number, data: { name?: string; hp_percent?: number; status?: string }) => void;
  addRevealedPokemon: (name: string) => void;
  setField: (field: { weather?: string; terrain?: string; screens?: { my?: string[]; opponent?: string[] } }) => void;
  setLogSummary: (summary: string) => void;
  setRule: (rule: 'single' | 'double') => void;
  resetBattle: () => void;
  setAdvice: (advice: BattleAdviceResponse) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const createInitialSingleState = (): BattleState => ({
  mode: 'battle',
  rule: 'single',
  turn: 1,
  my_side: {
    active: { name: '', hp_percent: 100, status: 'none' },
    back: Array(5).fill({ name: '', hp_percent: 100 }),
  },
  opponent_side: {
    active: { name: '', hp_percent: 100, status: 'none' },
    revealed: [],
  },
  field: {
    weather: 'none',
    terrain: 'none',
    screens: { my: [], opponent: [] },
  },
  log_summary: '',
});

const createInitialDoubleState = (): BattleState => ({
  mode: 'battle',
  rule: 'double',
  turn: 1,
  my_side: {
    active: [
      { name: '', hp_percent: 100, status: 'none' },
      { name: '', hp_percent: 100, status: 'none' },
    ],
    back: Array(4).fill({ name: '', hp_percent: 100 }),
  },
  opponent_side: {
    active: [
      { name: '', hp_percent: 100, status: 'none' },
      { name: '', hp_percent: 100, status: 'none' },
    ],
    revealed: [],
  },
  field: {
    weather: 'none',
    terrain: 'none',
    screens: { my: [], opponent: [] },
  },
  log_summary: '',
});

export const useBattleStore = create<BattleStateStore>((set) => ({
  battleState: null,
  advice: null,
  isLoading: false,
  error: null,

  setTurn: (turn) => {
    set((state) => {
      if (!state.battleState) return state;
      return {
        battleState: { ...state.battleState, turn },
      };
    });
  },

  updateMyActive: (index, data) => {
    set((state) => {
      if (!state.battleState) return state;
      
      if (state.battleState.rule === 'single') {
        const bs = state.battleState;
        return {
          battleState: {
            ...bs,
            my_side: {
              ...bs.my_side,
              active: { ...bs.my_side.active, ...data },
            },
          } as BattleState,
        };
      } else {
        const bs = state.battleState;
        const newActive = [...(bs.my_side as any).active];
        newActive[index] = { ...newActive[index], ...data };
        return {
          battleState: {
            ...bs,
            my_side: { ...bs.my_side, active: newActive },
          } as BattleState,
        };
      }
    });
  },

  updateMyBack: (index, data) => {
    set((state) => {
      if (!state.battleState) return state;
      
      const newBack = [...state.battleState.my_side.back];
      newBack[index] = { ...newBack[index], ...data };
      
      return {
        battleState: {
          ...state.battleState,
          my_side: { ...state.battleState.my_side, back: newBack },
        } as BattleState,
      };
    });
  },

  updateOpponentActive: (index, data) => {
    set((state) => {
      if (!state.battleState) return state;
      
      if (state.battleState.rule === 'single') {
        const bs = state.battleState;
        return {
          battleState: {
            ...bs,
            opponent_side: {
              ...bs.opponent_side,
              active: { ...bs.opponent_side.active, ...data },
            },
          } as BattleState,
        };
      } else {
        const bs = state.battleState;
        const newActive = [...(bs.opponent_side as any).active];
        newActive[index] = { ...newActive[index], ...data };
        return {
          battleState: {
            ...bs,
            opponent_side: { ...bs.opponent_side, active: newActive },
          } as BattleState,
        };
      }
    });
  },

  addRevealedPokemon: (name) => {
    set((state) => {
      if (!state.battleState) return state;
      
      if (state.battleState.opponent_side.revealed.includes(name)) {
        return state;
      }
      
      return {
        battleState: {
          ...state.battleState,
          opponent_side: {
            ...state.battleState.opponent_side,
            revealed: [...state.battleState.opponent_side.revealed, name],
          },
        } as BattleState,
      };
    });
  },

  setField: (field) => {
    set((state) => {
      if (!state.battleState) return state;
      
      return {
        battleState: {
          ...state.battleState,
          field: {
            ...state.battleState.field,
            ...field,
            screens: {
              ...state.battleState.field.screens,
              ...(field.screens || {}),
            },
          },
        } as BattleState,
      };
    });
  },

  setLogSummary: (summary) => {
    set((state) => {
      if (!state.battleState) return state;
      
      return {
        battleState: {
          ...state.battleState,
          log_summary: summary,
        } as BattleState,
      };
    });
  },

  setRule: (rule) => {
    set({
      battleState: rule === 'single' ? createInitialSingleState() : createInitialDoubleState(),
      advice: null,
      error: null,
    });
  },

  resetBattle: () => {
    set((state) => {
      const rule = state.battleState?.rule || 'single';
      return {
        battleState: rule === 'single' ? createInitialSingleState() : createInitialDoubleState(),
        advice: null,
        error: null,
      };
    });
  },

  setAdvice: (advice) => {
    set({ advice });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },
}));

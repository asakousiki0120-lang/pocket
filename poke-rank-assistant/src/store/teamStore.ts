import { create } from 'zustand';
import { Pokemon, TeamData } from '../types';

interface TeamState {
  currentTeam: TeamData | null;
  teams: TeamData[];
  
  // Actions
  setPokemon: (index: number, pokemon: Partial<Pokemon>) => void;
  addPokemon: () => void;
  removePokemon: (index: number) => void;
  setTeamName: (name: string) => void;
  setRule: (rule: 'single' | 'double') => void;
  saveTeam: () => void;
  loadTeam: (team: TeamData) => void;
  clearTeam: () => void;
}

const createEmptyPokemon = (): Pokemon => ({
  name: '',
  nature: '',
  ability: '',
  item: '',
  evs: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 },
  moves: ['', '', '', ''],
  role: '',
  teraType: '',
});

const createEmptyTeam = (): TeamData => ({
  id: crypto.randomUUID(),
  name: '新しいパーティ',
  rule: 'single',
  pokemon: Array(6).fill(null).map(() => createEmptyPokemon()),
  createdAt: new Date(),
  updatedAt: new Date(),
});

export const useTeamStore = create<TeamState>((set) => ({
  currentTeam: null,
  teams: [],

  setPokemon: (index, pokemon) => {
    set((state) => {
      if (!state.currentTeam) return state;
      
      const updatedPokemon = {
        ...state.currentTeam.pokemon[index],
        ...pokemon,
        evs: pokemon.evs ? { ...state.currentTeam.pokemon[index].evs, ...pokemon.evs } : state.currentTeam.pokemon[index].evs,
        moves: pokemon.moves ? pokemon.moves : state.currentTeam.pokemon[index].moves,
      };
      
      const newPokemon = [...state.currentTeam.pokemon];
      newPokemon[index] = updatedPokemon;
      
      return {
        currentTeam: {
          ...state.currentTeam,
          pokemon: newPokemon,
          updatedAt: new Date(),
        },
      };
    });
  },

  addPokemon: () => {
    set((state) => {
      if (!state.currentTeam) return state;
      if (state.currentTeam.pokemon.length >= 6) return state;
      
      return {
        currentTeam: {
          ...state.currentTeam,
          pokemon: [...state.currentTeam.pokemon, createEmptyPokemon()],
          updatedAt: new Date(),
        },
      };
    });
  },

  removePokemon: (index) => {
    set((state) => {
      if (!state.currentTeam) return state;
      
      const newPokemon = state.currentTeam.pokemon.filter((_, i) => i !== index);
      
      return {
        currentTeam: {
          ...state.currentTeam,
          pokemon: newPokemon,
          updatedAt: new Date(),
        },
      };
    });
  },

  setTeamName: (name) => {
    set((state) => {
      if (!state.currentTeam) return state;
      
      return {
        currentTeam: {
          ...state.currentTeam,
          name,
          updatedAt: new Date(),
        },
      };
    });
  },

  setRule: (rule) => {
    set((state) => {
      if (!state.currentTeam) return state;
      
      return {
        currentTeam: {
          ...state.currentTeam,
          rule,
          pokemon: rule === 'single' 
            ? state.currentTeam.pokemon.slice(0, 6)
            : state.currentTeam.pokemon,
          updatedAt: new Date(),
        },
      };
    });
  },

  saveTeam: () => {
    set((state) => {
      if (!state.currentTeam) return state;
      
      const existingIndex = state.teams.findIndex(t => t.id === state.currentTeam!.id);
      let newTeams;
      
      if (existingIndex >= 0) {
        newTeams = [...state.teams];
        newTeams[existingIndex] = state.currentTeam;
      } else {
        newTeams = [...state.teams, state.currentTeam];
      }
      
      return {
        teams: newTeams,
      };
    });
  },

  loadTeam: (team) => {
    set({ currentTeam: team });
  },

  clearTeam: () => {
    set({ currentTeam: createEmptyTeam() });
  },
}));

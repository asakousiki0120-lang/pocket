import React from 'react';
import { Pokemon } from '../types';

interface PokemonFormProps {
  index: number;
  pokemon: Pokemon;
  onUpdate: (index: number, data: Partial<Pokemon>) => void;
  onRemove: (index: number) => void;
}

const EV_STATS = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
const EV_STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  atk: '攻撃',
  def: '防御',
  spa: '特攻',
  spd: '特防',
  spe: '素早',
};

export const PokemonForm: React.FC<PokemonFormProps> = ({
  index,
  pokemon,
  onUpdate,
  onRemove,
}) => {
  const handleStatChange = (stat: typeof EV_STATS[number], value: string) => {
    const numValue = Math.min(252, Math.max(0, parseInt(value) || 0));
    onUpdate(index, {
      evs: { ...pokemon.evs, [stat]: numValue },
    });
  };

  const handleMoveChange = (moveIndex: number, value: string) => {
    const newMoves = [...pokemon.moves];
    newMoves[moveIndex] = value;
    onUpdate(index, { moves: newMoves });
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4 border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          ポケモン {index + 1}
        </h3>
        <button
          onClick={() => onRemove(index)}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          削除
        </button>
      </div>

      {/* 基本情報 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            名前
          </label>
          <input
            type="text"
            value={pokemon.name}
            onChange={(e) => onUpdate(index, { name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例：ガブリアス"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            テラスタル
          </label>
          <select
            value={pokemon.teraType || ''}
            onChange={(e) => onUpdate(index, { teraType: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">未設定</option>
            <option value="normal">ノーマル</option>
            <option value="fire">ほのお</option>
            <option value="water">みず</option>
            <option value="grass">くさ</option>
            <option value="electric">でんき</option>
            <option value="ice">こおり</option>
            <option value="fighting">かくとう</option>
            <option value="poison">どく</option>
            <option value="ground">じめん</option>
            <option value="flying">ひこう</option>
            <option value="psychic">エスパー</option>
            <option value="bug">むし</option>
            <option value="rock">いわ</option>
            <option value="ghost">ゴースト</option>
            <option value="dragon">ドラゴン</option>
            <option value="dark">あく</option>
            <option value="steel">はがね</option>
            <option value="fairy">フェアリー</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            性格
          </label>
          <input
            type="text"
            value={pokemon.nature || ''}
            onChange={(e) => onUpdate(index, { nature: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例：ようき"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            特性
          </label>
          <input
            type="text"
            value={pokemon.ability || ''}
            onChange={(e) => onUpdate(index, { ability: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例：さめはだ"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            持ち物
          </label>
          <input
            type="text"
            value={pokemon.item || ''}
            onChange={(e) => onUpdate(index, { item: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例：こだわりスカーフ"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            役割
          </label>
          <input
            type="text"
            value={pokemon.role || ''}
            onChange={(e) => onUpdate(index, { role: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例：物理アタッカー"
          />
        </div>
      </div>

      {/* 努力値 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          努力値（合計：{Object.values(pokemon.evs).reduce((a, b) => a + b, 0)}/510）
        </label>
        <div className="grid grid-cols-6 gap-2">
          {EV_STATS.map((stat) => (
            <div key={stat}>
              <label className="block text-xs text-gray-600 mb-1">
                {EV_STAT_LABELS[stat]}
              </label>
              <input
                type="number"
                min="0"
                max="252"
                step="4"
                value={pokemon.evs[stat]}
                onChange={(e) => handleStatChange(stat, e.target.value)}
                className="w-full px-2 py-1 border border-gray-300 rounded-md text-center text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 技 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          技
        </label>
        <div className="grid grid-cols-2 gap-2">
          {pokemon.moves.map((move, moveIndex) => (
            <input
              key={moveIndex}
              type="text"
              value={move}
              onChange={(e) => handleMoveChange(moveIndex, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={`技 ${moveIndex + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

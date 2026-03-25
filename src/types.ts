export interface PlayerStats {
  hp: number;
  maxHp: number;
  magic: number;
  maxMagic: number;
  housePoints: number;
  potions: number;
  deviation: number;
}

export interface Spell {
  id: string;
  name: string;
  damage: number;
  cost: number;
  chapterUnlocked: number;
  description: string;
}

export interface Item {
  id: string;
  name: string;
  description: string;
}

export interface Choice {
  id: string;
  text: string;
  isCanonical: boolean;
  deviationIncrease: number;
  consequence?: string;
  hpEffect?: number;
  magicEffect?: number;
  housePointsEffect?: number;
  potionEffect?: number;
  nextNarrative?: string;
  unlocksItem?: string;
}

export interface Enemy {
  name: string;
  emoji: string;
  hp: number;
  maxHp: number;
  attackMin: number;
  attackMax: number;
  weakness?: string;
  description: string;
  reward: {
    hp?: number;
    magic?: number;
    housePoints?: number;
    potions?: number;
    item?: string;
  };
}

export interface QuidditchDecision {
  situation: string;
  options: {
    text: string;
    isCorrect: boolean;
    housePointsEffect: number;
    deviationIncrease: number;
  }[];
}

export interface Chapter {
  id: number;
  title: string;
  emoji: string;
  type: 'narrative' | 'choice' | 'combat' | 'minigame' | 'ending';
  narrative: string;
  choices?: Choice[];
  enemy?: Enemy;
  quidditchDecisions?: QuidditchDecision[];
  spellLearned?: string[];
  itemFound?: string;
  chapterConsequence?: string;
}

export interface SaveSlot {
  id: number;
  chapter: number;
  chapterTitle: string;
  deviation: number;
  date: string;
  playerStats: PlayerStats;
  spells: string[];
  inventory: string[];
  history: string[];
  deviationHistory: string[];
  relations: Record<string, number>;
}

export interface GameState {
  currentChapter: number;
  player: PlayerStats;
  spells: string[];
  inventory: string[];
  relations: Record<string, number>;
  history: string[];
  currentNarrative: string;
  isLoading: boolean;
  gamePhase: 'intro' | 'playing' | 'choice' | 'combat' | 'minigame' | 'gameover' | 'ending' | 'save';
  saves: (SaveSlot | null)[];
  deviationHistory: string[];
  combatState?: CombatState;
  quidditchState?: QuidditchState;
  pendingChoiceConsequence?: string;
  showingConsequence: boolean;
}

export interface CombatState {
  enemy: Enemy;
  enemyHp: number;
  phase: 'player' | 'enemy' | 'victory' | 'defeat';
  log: string[];
}

export interface QuidditchState {
  decisions: QuidditchDecision[];
  currentDecision: number;
  results: boolean[];
  phase: 'playing' | 'complete';
}

import type { Spell } from '../types';

export const SPELLS: Record<string, Spell> = {
  wingardium_leviosa: {
    id: 'wingardium_leviosa',
    name: 'Wingardium Leviosa',
    damage: 20,
    cost: 10,
    chapterUnlocked: 10,
    description: 'Levanta objetos e inimigos',
  },
  expelliarmus: {
    id: 'expelliarmus',
    name: 'Expelliarmus',
    damage: 30,
    cost: 18,
    chapterUnlocked: 16,
    description: 'Desarma e empurra o inimigo',
  },
  stupefy: {
    id: 'stupefy',
    name: 'Stupefy',
    damage: 38,
    cost: 25,
    chapterUnlocked: 16,
    description: 'Atordoa o inimigo com força',
  },
  protego: {
    id: 'protego',
    name: 'Protego',
    damage: 0,
    cost: 20,
    chapterUnlocked: 16,
    description: 'Escudo mágico — absorve próximo ataque',
  },
  petrificus_totalus: {
    id: 'petrificus_totalus',
    name: 'Petrificus Totalus',
    damage: 18,
    cost: 15,
    chapterUnlocked: 16,
    description: 'Petrifica o inimigo por um turno',
  },
  lumos_maxima: {
    id: 'lumos_maxima',
    name: 'Lumos Maxima',
    damage: 45,
    cost: 32,
    chapterUnlocked: 16,
    description: 'Luz ofuscante — dano máximo',
  },
};

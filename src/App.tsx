import { useState, useEffect, useCallback } from 'react';
import type { GameState, SaveSlot, PlayerStats } from './types';
import { CHAPTERS } from './data/chapters';
import { SPELLS } from './data/spells';
import { generateNarrative } from './api';

// ─── Constants ─────────────────────────────────────────────────────────────

const INITIAL_PLAYER: PlayerStats = {
  hp: 100, maxHp: 100,
  magic: 80, maxMagic: 80,
  housePoints: 0,
  potions: 2,
  deviation: 0,
};

const INITIAL_STATE: GameState = {
  currentChapter: 1,
  player: { ...INITIAL_PLAYER },
  spells: [],
  inventory: [],
  relations: { ron: 0, hermione: 0, hagrid: 0, dumbledore: 0, malfoy: -20 },
  history: [],
  currentNarrative: '',
  isLoading: false,
  gamePhase: 'intro',
  saves: [null, null, null],
  deviationHistory: [],
  showingConsequence: false,
};

// ─── Colour palette ─────────────────────────────────────────────────────────

const C = {
  bg: '#07000f',
  bgCard: '#110020',
  bgCardLight: '#1a0035',
  gold: '#e8d48b',
  purple: '#c084fc',
  red: '#dc2626',
  yellow: '#fbbf24',
  green: '#6ee7b7',
  blue: '#60a5fa',
  gray: '#6b7280',
  white: '#f9fafb',
  border: '#2d1b4e',
};

// ─── Utility helpers ────────────────────────────────────────────────────────

function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)); }

function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function getEndingData(deviation: number) {
  if (deviation <= 10) return { title: '🏆 Final Canônico', subtitle: 'Exatamente como o livro', color: C.gold };
  if (deviation <= 35) return { title: '🌟 Final Alternativo Leve', subtitle: 'Pequenas diferenças, mas Voldemort foi derrotado', color: C.green };
  if (deviation <= 65) return { title: '🔀 Final Alternativo', subtitle: 'Aliados diferentes, papéis trocados', color: C.blue };
  if (deviation <= 89) return { title: '🌑 Final Sombrio', subtitle: 'A Pedra esteve em perigo — e o preço foi alto', color: C.red };
  return { title: '✨ Final Secreto', subtitle: 'Uma história completamente inédita se desenrolou', color: C.purple };
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function Bar({ value, max, color, label }: { value: number; max: number; color: string; label: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.gold, marginBottom: 2 }}>
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>
      <div style={{ background: '#1a0035', borderRadius: 4, height: 8, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.4s ease' }} />
      </div>
    </div>
  );
}

function Btn({ children, onClick, disabled, variant = 'primary', style = {} }:
  { children: React.ReactNode; onClick: () => void; disabled?: boolean; variant?: 'primary' | 'secondary' | 'danger' | 'canonical'; style?: React.CSSProperties }) {
  const base: React.CSSProperties = {
    border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', borderRadius: 8,
    padding: '10px 16px', fontSize: 14, fontFamily: 'Georgia, serif',
    transition: 'all 0.2s', opacity: disabled ? 0.5 : 1, ...style,
  };
  const variants: Record<string, React.CSSProperties> = {
    primary: { background: '#3b0764', color: C.gold, border: `1px solid ${C.purple}` },
    secondary: { background: '#1a0035', color: C.purple, border: `1px solid ${C.border}` },
    danger: { background: '#450a0a', color: '#fca5a5', border: '1px solid #dc2626' },
    canonical: { background: '#1c1a00', color: C.yellow, border: `1px solid ${C.yellow}` },
  };
  return (
    <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12,
      padding: 16, ...style,
    }}>
      {children}
    </div>
  );
}

// ─── SidePanel ───────────────────────────────────────────────────────────────

function SidePanel({ gs }: { gs: GameState }) {
  const { player, spells, inventory, relations } = gs;
  const [tab, setTab] = useState<'stats' | 'spells' | 'inventory' | 'relations'>('stats');

  const tabs = [
    { id: 'stats', label: '📊' },
    { id: 'spells', label: '🧙' },
    { id: 'inventory', label: '🎒' },
    { id: 'relations', label: '🧑' },
  ] as const;

  return (
    <div style={{ width: 220, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Card>
        <div style={{ fontSize: 11, color: C.gray, marginBottom: 4 }}>Capítulo {gs.currentChapter}/18</div>
        <div style={{ fontSize: 12, color: C.purple, fontWeight: 'bold', marginBottom: 8 }}>
          Desvio: {player.deviation}%
        </div>
        <div style={{ background: '#1a0035', borderRadius: 4, height: 6 }}>
          <div style={{
            width: `${player.deviation}%`, height: '100%',
            background: player.deviation > 66 ? C.red : player.deviation > 35 ? C.yellow : C.green,
            borderRadius: 4, transition: 'width 0.4s',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: C.gray, marginTop: 2 }}>
          <span>Fiel</span><span>Alternativo</span>
        </div>
      </Card>

      <Card style={{ padding: 8 }}>
        <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: '4px 0', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 14,
              background: tab === t.id ? '#3b0764' : '#1a0035',
              color: tab === t.id ? C.gold : C.gray,
              transition: 'all 0.2s',
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'stats' && (
          <div>
            <Bar value={player.hp} max={player.maxHp} color={C.red} label="❤️ Vida" />
            <Bar value={player.magic} max={player.maxMagic} color={C.blue} label="⚡ Magia" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.gold, marginTop: 8 }}>
              <span>🏆 Pontos</span><span style={{ color: C.yellow }}>{player.housePoints}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.gold, marginTop: 4 }}>
              <span>🧪 Poções</span><span style={{ color: C.green }}>{player.potions}</span>
            </div>
          </div>
        )}

        {tab === 'spells' && (
          <div style={{ maxHeight: 180, overflowY: 'auto' }}>
            {spells.length === 0 ? (
              <div style={{ color: C.gray, fontSize: 12 }}>Nenhum feitiço aprendido ainda.</div>
            ) : spells.map(sid => {
              const s = SPELLS[sid];
              return s ? (
                <div key={sid} style={{ marginBottom: 8 }}>
                  <div style={{ color: C.purple, fontSize: 12, fontWeight: 'bold' }}>{s.name}</div>
                  <div style={{ color: C.gray, fontSize: 10 }}>Dano: {s.damage || '—'} · Custo: {s.cost} ⚡</div>
                  <div style={{ color: C.gray, fontSize: 10 }}>{s.description}</div>
                </div>
              ) : null;
            })}
          </div>
        )}

        {tab === 'inventory' && (
          <div style={{ maxHeight: 180, overflowY: 'auto' }}>
            {inventory.length === 0 ? (
              <div style={{ color: C.gray, fontSize: 12 }}>Inventário vazio.</div>
            ) : inventory.map(item => (
              <div key={item} style={{ color: C.gold, fontSize: 12, marginBottom: 4 }}>• {item.replace(/_/g, ' ')}</div>
            ))}
          </div>
        )}

        {tab === 'relations' && (
          <div style={{ maxHeight: 180, overflowY: 'auto' }}>
            {Object.entries(relations).map(([name, val]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4, color: C.gold }}>
                <span style={{ textTransform: 'capitalize' }}>{name}</span>
                <span style={{ color: val >= 0 ? C.green : C.red }}>{val > 0 ? '+' : ''}{val}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ─── IntroScreen ─────────────────────────────────────────────────────────────

function IntroScreen({ onStart, onLoad, saves }: {
  onStart: () => void;
  onLoad: (slot: SaveSlot) => void;
  saves: (SaveSlot | null)[];
}) {
  const hasSaves = saves.some(Boolean);
  const hasApiKey = !!import.meta.env.VITE_ANTHROPIC_API_KEY;

  return (
    <div style={{
      minHeight: '100vh', background: `linear-gradient(135deg, ${C.bg} 0%, #110020 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 24, fontFamily: 'Georgia, serif',
    }}>
      <div style={{ textAlign: 'center', maxWidth: 600 }}>
        <div style={{ fontSize: 64, marginBottom: 8 }}>⚡</div>
        <h1 style={{
          fontSize: 32, color: C.gold, marginBottom: 8,
          textShadow: `0 0 20px ${C.purple}`, letterSpacing: 2, margin: 0,
        }}>
          Harry Potter
        </h1>
        <h2 style={{ fontSize: 18, color: C.purple, marginBottom: 4, fontWeight: 'normal', margin: '8px 0 4px' }}>
          e a Pedra Filosofal
        </h2>
        <div style={{ fontSize: 14, color: C.gold, letterSpacing: 4, marginBottom: 32 }}>A SUA HISTÓRIA</div>

        <p style={{ color: C.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 32 }}>
          Um RPG narrativo por turnos fiel ao Livro 1 de Harry Potter.<br />
          Siga o livro — ou reescreva o destino.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <Btn onClick={onStart} style={{ width: 240, padding: '14px 0', fontSize: 16 }}>
            ⚡ Nova Aventura
          </Btn>

          {hasSaves && (
            <div style={{ width: '100%', maxWidth: 440 }}>
              <div style={{ color: C.gray, fontSize: 13, marginBottom: 8, textAlign: 'center' }}>— Continuar —</div>
              {saves.map((s, i) => s ? (
                <div key={i} style={{ marginBottom: 8 }}>
                  <Btn variant="secondary" onClick={() => onLoad(s)} style={{ width: '100%', textAlign: 'left' }}>
                    💾 Slot {i + 1}: Cap. {s.chapter} — {s.chapterTitle} ({s.deviation}% desvio) · {s.date}
                  </Btn>
                </div>
              ) : null)}
            </div>
          )}
        </div>

        <p style={{ color: C.gray, fontSize: 11, marginTop: 32 }}>
          {hasApiKey
            ? '✅ API Claude conectada — narrativas dinâmicas ativas'
            : '⚠️ Sem VITE_ANTHROPIC_API_KEY — usando narrativas pré-escritas'}
        </p>
      </div>
    </div>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────

function Header({ chapter, title, onSave, onMenu }: {
  chapter: number; title: string; onSave: () => void; onMenu: () => void;
}) {
  return (
    <div style={{
      background: '#0d0018', borderBottom: `1px solid ${C.border}`,
      padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: 'Georgia, serif',
    }}>
      <div>
        <span style={{ color: C.gray, fontSize: 12 }}>Capítulo {chapter} — </span>
        <span style={{ color: C.gold, fontSize: 14, fontWeight: 'bold' }}>{title}</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Btn variant="secondary" onClick={onSave} style={{ padding: '6px 12px', fontSize: 12 }}>💾 Salvar</Btn>
        <Btn variant="secondary" onClick={onMenu} style={{ padding: '6px 12px', fontSize: 12 }}>🏠 Menu</Btn>
      </div>
    </div>
  );
}

// ─── NarrativePanel ──────────────────────────────────────────────────────────

function NarrativePanel({ emoji, narrative, isLoading }: {
  emoji: string; narrative: string; isLoading: boolean;
}) {
  return (
    <Card style={{ flex: 1, marginBottom: 16 }}>
      <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 16 }}>{emoji}</div>
      {isLoading ? (
        <div style={{ textAlign: 'center', color: C.purple, fontSize: 14, padding: 32 }}>
          <div style={{ fontSize: 24, marginBottom: 8 }}>✨</div>
          A IA está tecendo sua narrativa...
        </div>
      ) : (
        <div style={{
          color: C.white, fontSize: 15, lineHeight: 1.9, whiteSpace: 'pre-wrap',
          fontFamily: 'Georgia, serif',
        }}>
          {narrative}
        </div>
      )}
    </Card>
  );
}

// ─── ChoicePanel ─────────────────────────────────────────────────────────────

function ChoicePanel({ choices, onChoice, disabled }: {
  choices: NonNullable<(typeof CHAPTERS)[0]['choices']>;
  onChoice: (choiceId: string) => void;
  disabled: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {choices.map(c => (
        <Btn
          key={c.id}
          variant={c.isCanonical ? 'canonical' : 'primary'}
          onClick={() => onChoice(c.id)}
          disabled={disabled}
          style={{ textAlign: 'left', lineHeight: 1.5 }}
        >
          {c.text}
          {c.isCanonical && <span style={{ fontSize: 11, opacity: 0.7, marginLeft: 8 }}>📖 canônico</span>}
          {!c.isCanonical && c.deviationIncrease > 0 && (
            <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 8 }}>+{c.deviationIncrease}% desvio</span>
          )}
        </Btn>
      ))}
    </div>
  );
}

// ─── ConsequencePanel ────────────────────────────────────────────────────────

function ConsequencePanel({ text, onContinue }: { text: string; onContinue: () => void }) {
  return (
    <Card style={{ border: `1px solid ${C.purple}`, background: '#1a0035', marginBottom: 16 }}>
      <div style={{ fontSize: 14, color: C.gold, marginBottom: 8 }}>⚡ Consequência</div>
      <p style={{ color: C.white, fontSize: 14, lineHeight: 1.7, marginBottom: 16, margin: '0 0 16px' }}>{text}</p>
      <Btn onClick={onContinue}>Continuar →</Btn>
    </Card>
  );
}

// ─── CombatScreen ────────────────────────────────────────────────────────────

function CombatScreen({ gs, onAction }: {
  gs: GameState;
  onAction: (action: 'spell' | 'potion', spellId?: string) => void;
}) {
  const cs = gs.combatState!;
  const { enemy, enemyHp, phase, log } = cs;
  const { player, spells } = gs;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: 'Georgia, serif' }}>
      <Card style={{ border: `1px solid ${C.red}`, textAlign: 'center' }}>
        <div style={{ fontSize: 48 }}>{enemy.emoji}</div>
        <div style={{ color: C.red, fontSize: 18, fontWeight: 'bold', marginBottom: 4 }}>{enemy.name}</div>
        <div style={{ fontSize: 12, color: C.gray, marginBottom: 12 }}>{enemy.description}</div>
        <Bar value={enemyHp} max={enemy.maxHp} color={C.red} label="❤️ Vida do Inimigo" />
        {enemy.weakness && (
          <div style={{ fontSize: 11, color: C.yellow, marginTop: 4 }}>
            ⚠️ Fraqueza: {SPELLS[enemy.weakness]?.name ?? enemy.weakness} (+80% dano)
          </div>
        )}
      </Card>

      <Card>
        <Bar value={player.hp} max={player.maxHp} color={C.green} label="❤️ Sua Vida" />
        <Bar value={player.magic} max={player.maxMagic} color={C.blue} label="⚡ Sua Magia" />
      </Card>

      <Card style={{ maxHeight: 120, overflowY: 'auto', padding: 10 }}>
        {log.slice(-5).map((line, i) => (
          <div key={i} style={{
            fontSize: 13, marginBottom: 2,
            color: i === Math.min(log.length, 5) - 1 ? C.gold : C.gray,
          }}>
            {line}
          </div>
        ))}
      </Card>

      {phase === 'player' && (
        <div>
          <div style={{ color: C.gold, fontSize: 13, marginBottom: 8 }}>⚔️ Seu turno — escolha uma ação:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            {spells.map(sid => {
              const s = SPELLS[sid];
              if (!s) return null;
              const canCast = player.magic >= s.cost;
              return (
                <Btn key={sid} variant="primary" onClick={() => onAction('spell', sid)} disabled={!canCast}
                  style={{ fontSize: 12, padding: '8px 12px' }}>
                  {s.name}<br />
                  <span style={{ fontSize: 10, opacity: 0.7 }}>Dano: {s.damage || 'Escudo'} · ⚡{s.cost}</span>
                </Btn>
              );
            })}
          </div>
          {player.potions > 0 && (
            <Btn variant="secondary" onClick={() => onAction('potion')} style={{ fontSize: 12 }}>
              🧪 Usar Poção ({player.potions} restante{player.potions !== 1 ? 's' : ''}) — Restaura 40 HP
            </Btn>
          )}
          {spells.length === 0 && player.potions === 0 && (
            <div style={{ color: C.red, fontSize: 13 }}>Sem feitiços nem poções! Você está em apuros...</div>
          )}
        </div>
      )}

      {phase === 'enemy' && (
        <div style={{ color: C.red, textAlign: 'center', fontSize: 14, padding: 8 }}>
          ⏳ Turno do inimigo...
        </div>
      )}

      {phase === 'victory' && (
        <Card style={{ border: `1px solid ${C.green}`, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🏆</div>
          <div style={{ color: C.green, fontSize: 18, marginBottom: 16 }}>Vitória!</div>
          <Btn onClick={() => onAction('spell', '__continue__')}>Continuar a história →</Btn>
        </Card>
      )}

      {phase === 'defeat' && (
        <Card style={{ border: `1px solid ${C.red}`, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>💀</div>
          <div style={{ color: C.red, fontSize: 18, marginBottom: 16 }}>Você foi derrotado...</div>
          <Btn variant="danger" onClick={() => onAction('spell', '__retry__')}>Tentar novamente</Btn>
        </Card>
      )}

      <div style={{ fontSize: 11, color: C.gray, textAlign: 'center' }}>
        Acertar a fraqueza do inimigo dá +80% de dano
      </div>
    </div>
  );
}

// ─── QuidditchScreen ─────────────────────────────────────────────────────────

function QuidditchScreen({ gs, onDecision }: {
  gs: GameState;
  onDecision: (optionIndex: number) => void;
}) {
  const qs = gs.quidditchState!;
  const dec = qs.decisions[qs.currentDecision];
  const progress = `${qs.currentDecision + 1}/${qs.decisions.length}`;

  if (qs.phase === 'complete') {
    const correct = qs.results.filter(Boolean).length;
    const total = qs.results.length;
    const won = correct >= Math.ceil(total / 2);
    return (
      <Card style={{ textAlign: 'center', border: `1px solid ${won ? C.green : C.red}` }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🏅</div>
        <div style={{ color: won ? C.green : C.red, fontSize: 20, marginBottom: 8 }}>
          {won ? 'Pomo capturado! Grifinória vence!' : 'Jogo perdido...'}
        </div>
        <div style={{ color: C.gray, fontSize: 14, marginBottom: 16 }}>
          Decisões corretas: {correct}/{total}
        </div>
        <Btn onClick={() => onDecision(-1)}>Continuar →</Btn>
      </Card>
    );
  }

  return (
    <div style={{ fontFamily: 'Georgia, serif' }}>
      <Card style={{ marginBottom: 16, textAlign: 'center', border: `1px solid ${C.yellow}` }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🧹</div>
        <div style={{ color: C.yellow, fontSize: 11, marginBottom: 8 }}>QUADRIBOL — Decisão {progress}</div>
        <p style={{ color: C.white, fontSize: 15, lineHeight: 1.7, margin: 0 }}>{dec.situation}</p>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {dec.options.map((opt, i) => (
          <Btn key={i} variant="primary" onClick={() => onDecision(i)} style={{ textAlign: 'left', lineHeight: 1.5 }}>
            {opt.text}
          </Btn>
        ))}
      </div>
    </div>
  );
}

// ─── SaveScreen ──────────────────────────────────────────────────────────────

function SaveScreen({ gs, onSave, onClose }: {
  gs: GameState;
  onSave: (slotIndex: number) => void;
  onClose: () => void;
}) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <Card style={{ width: 420, border: `1px solid ${C.purple}` }}>
        <div style={{ color: C.gold, fontSize: 18, marginBottom: 16, textAlign: 'center' }}>💾 Salvar Jogo</div>
        {gs.saves.map((s, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <Btn variant="secondary" onClick={() => onSave(i)} style={{ width: '100%', textAlign: 'left' }}>
              Slot {i + 1}: {s
                ? `Cap. ${s.chapter} — ${s.chapterTitle} (${s.deviation}% desvio) · ${s.date}`
                : 'Vazio — salvar aqui'}
            </Btn>
          </div>
        ))}
        <Btn variant="secondary" onClick={onClose} style={{ width: '100%', marginTop: 4 }}>Cancelar</Btn>
      </Card>
    </div>
  );
}

// ─── EndingScreen ────────────────────────────────────────────────────────────

function EndingScreen({ gs, onRestart }: { gs: GameState; onRestart: () => void }) {
  const ending = getEndingData(gs.player.deviation);

  const endingNarratives: Record<string, string> = {
    canonical: `Dumbledore sorri e distribui pontos finais: 10 para Ron pela coragem no xadrez, 10 para Hermione pela lógica fria, 20 para você por pura coragem em face do perigo — e 10 pelo mérito de ser um bom amigo.

A Grifinória vence a Taça das Casas. O Grande Salão é transformado em vermelho e dourado. Neville chora de alegria ao receber seus 10 pontos extras.

No expresso de Hogwarts, de volta para casa, Ron me ensina a jogar batalha de feitiços. Hermione já está lendo os livros do segundo ano. E eu olho pela janela enquanto o castelo vai sumindo na distância — com a certeza absoluta: vou voltar.`,
    light: `Dumbledore olha para mim com seus olhos azuis brilhantes e diz: "Você fez escolhas diferentes — mas o coração que as guiou era o mesmo. A Pedra está segura. Voldemort, enfraquecido, foge mais uma vez."

Alguns detalhes são diferentes. Amizades se formaram de maneiras inesperadas. Mas o que importa permanece intacto: a coragem, a lealdade, o amor que protege. Grifinória vence — e você sobe no trem sabendo que reescreveu algumas páginas. Não todas. Mas as que importavam para você.`,
    medium: `A cerimônia de fim de ano é mais silenciosa do que o previsto. As escolhas que fiz mudaram alianças, embaralharam papéis. A Pedra foi destruída — mas o caminho até lá foi tortuoso, cheio de riscos que o livro não previa.

Olhando para meus amigos — alguns dos quais mal reconheço como os do livro que conhecia — entendo algo que Dumbledore talvez soubesse desde o início: há mil histórias dentro de uma única história. E eu escolhi contar a minha.`,
    dark: `Não foi uma vitória limpa.

A Pedra esteve perigosamente próxima de cair nas mãos de Voldemort. Algumas de minhas escolhas, com a melhor das intenções, quase custaram tudo. Dumbledore me olha na Ala Hospitalar com algo que não é exatamente reprovação — mas é o olhar de alguém que viu como o destino pode ser frágil.

"Você sobreviveu," ele diz. "Isso sempre foi o mais importante." Mas nos olhos dele há uma sombra. E no meu coração, uma pergunta que não vai me deixar dormir tão cedo: e se eu tivesse feito diferente?`,
    secret: `Ninguém esperava isso.

A história que se desenrolou é tão diferente do que qualquer livro descreveria que os próprios professores ficam em silêncio quando Dumbledore tenta resumir os eventos. "Extraordinário," ele diz finalmente, com um brilho nos olhos que parece genuíno espanto. "Em cinquenta anos de ensino, nunca vi nada assim."

Voldemort foi derrotado — mas de uma forma que nenhuma profecia previu. A Pedra está segura por razões que desafiam a lógica mágica convencional. E eu, Harry Potter, não apenas sobrevivi: reescrevi as regras do que é possível.`,
  };

  const narrative = gs.player.deviation <= 10 ? endingNarratives.canonical
    : gs.player.deviation <= 35 ? endingNarratives.light
    : gs.player.deviation <= 65 ? endingNarratives.medium
    : gs.player.deviation <= 89 ? endingNarratives.dark
    : endingNarratives.secret;

  return (
    <div style={{
      minHeight: '100vh', background: `linear-gradient(135deg, ${C.bg} 0%, #110020 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 24, fontFamily: 'Georgia, serif',
    }}>
      <div style={{ maxWidth: 640, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🏰</div>
          <div style={{ fontSize: 28, color: ending.color, fontWeight: 'bold', marginBottom: 4 }}>{ending.title}</div>
          <div style={{ fontSize: 14, color: C.gray }}>{ending.subtitle}</div>
          <div style={{ fontSize: 12, color: C.purple, marginTop: 8 }}>Desvio total: {gs.player.deviation}%</div>
        </div>

        <Card style={{ marginBottom: 24, border: `1px solid ${ending.color}` }}>
          <div style={{ color: C.white, fontSize: 15, lineHeight: 1.9, whiteSpace: 'pre-wrap' }}>
            {narrative}
          </div>
        </Card>

        <Card style={{ marginBottom: 24 }}>
          <div style={{ color: C.gold, fontSize: 14, marginBottom: 12 }}>📊 Resumo da sua história</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 13 }}>
            <div style={{ color: C.gray }}>Pontos de casa</div>
            <div style={{ color: C.yellow }}>{gs.player.housePoints}</div>
            <div style={{ color: C.gray }}>Feitiços aprendidos</div>
            <div style={{ color: C.blue }}>{gs.spells.length}</div>
            <div style={{ color: C.gray }}>Itens coletados</div>
            <div style={{ color: C.green }}>{gs.inventory.length}</div>
            <div style={{ color: C.gray }}>Decisões alternativas</div>
            <div style={{ color: C.purple }}>{gs.deviationHistory.length}</div>
          </div>
        </Card>

        <div style={{ textAlign: 'center' }}>
          <Btn onClick={onRestart} style={{ fontSize: 16, padding: '14px 32px' }}>
            ⚡ Jogar Novamente
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ─── GameOverScreen ───────────────────────────────────────────────────────────

function GameOverScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div style={{
      minHeight: '100vh', background: `linear-gradient(135deg, ${C.bg} 0%, #1a0000 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Georgia, serif',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>💀</div>
        <h2 style={{ color: C.red, fontSize: 28, marginBottom: 8 }}>Game Over</h2>
        <p style={{ color: C.gray, fontSize: 14, marginBottom: 32 }}>
          Sua vida chegou a zero. A história de Harry Potter continua — mas sem você desta vez.
        </p>
        <Btn onClick={onRestart} style={{ fontSize: 16, padding: '14px 32px' }}>
          ⚡ Tentar Novamente
        </Btn>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [gs, setGs] = useState<GameState>(INITIAL_STATE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hp-rpg-saves');
      if (saved) {
        const saves = JSON.parse(saved) as (SaveSlot | null)[];
        setGs(prev => ({ ...prev, saves }));
      }
    } catch { /* ignore */ }
  }, []);

  const updateGs = useCallback((updates: Partial<GameState> | ((prev: GameState) => Partial<GameState>)) => {
    setGs(prev => {
      const u = typeof updates === 'function' ? updates(prev) : updates;
      return { ...prev, ...u };
    });
  }, []);

  function startNewGame() {
    const ch = CHAPTERS[0];
    setGs(prev => ({
      ...INITIAL_STATE,
      saves: prev.saves,
      currentNarrative: ch.narrative,
      gamePhase: 'choice',
    }));
  }

  function loadSave(slot: SaveSlot) {
    const chapter = CHAPTERS[slot.chapter - 1];
    setGs(prev => ({
      ...INITIAL_STATE,
      saves: prev.saves,
      currentChapter: slot.chapter,
      player: slot.playerStats,
      spells: slot.spells,
      inventory: slot.inventory,
      history: slot.history,
      deviationHistory: slot.deviationHistory,
      relations: slot.relations,
      currentNarrative: chapter?.narrative ?? '',
      gamePhase: chapter?.type === 'combat' ? 'combat'
        : chapter?.type === 'minigame' ? 'minigame'
        : 'choice',
    }));
  }

  function saveGame(slotIndex: number) {
    const chapter = CHAPTERS[gs.currentChapter - 1];
    const slot: SaveSlot = {
      id: slotIndex,
      chapter: gs.currentChapter,
      chapterTitle: chapter?.title ?? '',
      deviation: gs.player.deviation,
      date: new Date().toLocaleDateString('pt-BR'),
      playerStats: gs.player,
      spells: gs.spells,
      inventory: gs.inventory,
      history: gs.history,
      deviationHistory: gs.deviationHistory,
      relations: gs.relations,
    };
    setGs(prev => {
      const saves = [...prev.saves];
      saves[slotIndex] = slot;
      try { localStorage.setItem('hp-rpg-saves', JSON.stringify(saves)); } catch { /* ignore */ }
      return { ...prev, saves, gamePhase: 'choice' };
    });
  }

  async function handleChoice(choiceId: string) {
    const chapter = CHAPTERS[gs.currentChapter - 1];
    const choice = chapter?.choices?.find(c => c.id === choiceId);
    if (!choice) return;

    let newNarrative = gs.currentNarrative;
    const newDeviationHistory = [...gs.deviationHistory];
    let newPlayer = { ...gs.player };
    let newInventory = [...gs.inventory];
    let newSpells = [...gs.spells];

    if (choice.hpEffect) newPlayer.hp = clamp(newPlayer.hp + choice.hpEffect, 0, newPlayer.maxHp);
    if (choice.magicEffect) newPlayer.magic = clamp(newPlayer.magic + choice.magicEffect, 0, newPlayer.maxMagic);
    if (choice.housePointsEffect) newPlayer.housePoints = Math.max(0, newPlayer.housePoints + choice.housePointsEffect);
    if (choice.potionEffect) newPlayer.potions = Math.max(0, newPlayer.potions + choice.potionEffect);
    if (choice.unlocksItem && !newInventory.includes(choice.unlocksItem)) newInventory.push(choice.unlocksItem);

    if (choice.deviationIncrease > 0) {
      newPlayer.deviation = clamp(newPlayer.deviation + choice.deviationIncrease, 0, 100);
      newDeviationHistory.push(`Cap.${gs.currentChapter}: ${choice.text}`);
    }

    if (newPlayer.hp <= 0) {
      updateGs({ player: newPlayer, gamePhase: 'gameover' });
      return;
    }

    if (chapter.spellLearned) {
      chapter.spellLearned.forEach(s => { if (!newSpells.includes(s)) newSpells.push(s); });
    }

    if (!choice.isCanonical) {
      updateGs({ isLoading: true, player: newPlayer, inventory: newInventory, spells: newSpells, deviationHistory: newDeviationHistory });
      const canonicalChoice = chapter.choices?.find(c => c.isCanonical);
      try {
        newNarrative = await generateNarrative({
          chapterNumber: gs.currentChapter,
          chapterSituation: chapter.title,
          canonicalChoice: canonicalChoice?.text ?? '',
          alternativeChoice: choice.text,
          deviationHistory: newDeviationHistory,
        });
      } catch { /* fallback handled inside */ }
      updateGs({ isLoading: false });
    }

    const consequence = choice.consequence ?? '';
    setGs(prev => ({
      ...prev,
      player: newPlayer,
      inventory: newInventory,
      spells: newSpells,
      deviationHistory: newDeviationHistory,
      currentNarrative: newNarrative,
      pendingChoiceConsequence: consequence,
      showingConsequence: !!consequence,
      history: [...prev.history, `Cap.${gs.currentChapter}: ${choice.text}`],
      isLoading: false,
    }));

    if (!consequence) {
      advanceChapter(newPlayer, newInventory, newSpells, newDeviationHistory);
    }
  }

  function advanceChapter(
    player = gs.player,
    inventory = gs.inventory,
    spells = gs.spells,
    deviationHistory = gs.deviationHistory,
  ) {
    const next = gs.currentChapter + 1;

    if (next > CHAPTERS.length) {
      updateGs({ gamePhase: 'ending', player, inventory, spells, deviationHistory });
      return;
    }

    const nextChapter = CHAPTERS[next - 1];
    let newSpells = [...spells];

    if (nextChapter.spellLearned) {
      nextChapter.spellLearned.forEach(s => { if (!newSpells.includes(s)) newSpells.push(s); });
    }
    // Ensure Wingardium Leviosa is available for chapter 10 combat
    if (next === 10 && !newSpells.includes('wingardium_leviosa')) {
      newSpells.push('wingardium_leviosa');
    }

    const newGs: Partial<GameState> = {
      currentChapter: next,
      player,
      inventory,
      spells: newSpells,
      deviationHistory,
      currentNarrative: nextChapter.narrative,
      showingConsequence: false,
      pendingChoiceConsequence: undefined,
    };

    if (nextChapter.type === 'combat' && nextChapter.enemy) {
      newGs.gamePhase = 'combat';
      newGs.combatState = {
        enemy: nextChapter.enemy,
        enemyHp: nextChapter.enemy.hp,
        phase: 'player',
        log: [`⚔️ ${nextChapter.enemy.name} aparece! HP: ${nextChapter.enemy.hp}`],
      };
    } else if (nextChapter.type === 'minigame' && nextChapter.quidditchDecisions) {
      newGs.gamePhase = 'minigame';
      newGs.quidditchState = {
        decisions: nextChapter.quidditchDecisions,
        currentDecision: 0,
        results: [],
        phase: 'playing',
      };
    } else if (nextChapter.type === 'ending') {
      newGs.gamePhase = 'ending';
    } else {
      newGs.gamePhase = 'choice';
    }

    updateGs(newGs);
  }

  function afterConsequence() {
    updateGs({ showingConsequence: false });
    // Need to use current state values
    setGs(prev => {
      const next = prev.currentChapter + 1;
      if (next > CHAPTERS.length) return { ...prev, gamePhase: 'ending', showingConsequence: false };

      const nextChapter = CHAPTERS[next - 1];
      let newSpells = [...prev.spells];
      if (nextChapter.spellLearned) {
        nextChapter.spellLearned.forEach(s => { if (!newSpells.includes(s)) newSpells.push(s); });
      }
      if (next === 10 && !newSpells.includes('wingardium_leviosa')) newSpells.push('wingardium_leviosa');

      const base: Partial<GameState> = {
        currentChapter: next,
        spells: newSpells,
        currentNarrative: nextChapter.narrative,
        showingConsequence: false,
        pendingChoiceConsequence: undefined,
      };

      if (nextChapter.type === 'combat' && nextChapter.enemy) {
        return { ...prev, ...base, gamePhase: 'combat', combatState: {
          enemy: nextChapter.enemy, enemyHp: nextChapter.enemy.hp,
          phase: 'player', log: [`⚔️ ${nextChapter.enemy.name} aparece! HP: ${nextChapter.enemy.hp}`],
        }};
      }
      if (nextChapter.type === 'minigame' && nextChapter.quidditchDecisions) {
        return { ...prev, ...base, gamePhase: 'minigame', quidditchState: {
          decisions: nextChapter.quidditchDecisions, currentDecision: 0, results: [], phase: 'playing',
        }};
      }
      if (nextChapter.type === 'ending') return { ...prev, ...base, gamePhase: 'ending' };
      return { ...prev, ...base, gamePhase: 'choice' };
    });
  }

  function handleCombatAction(action: 'spell' | 'potion', spellId?: string) {
    if (spellId === '__continue__') { advanceChapter(); return; }
    if (spellId === '__retry__') {
      const chapter = CHAPTERS[gs.currentChapter - 1];
      if (chapter?.enemy) {
        updateGs({
          combatState: { enemy: chapter.enemy, enemyHp: chapter.enemy.hp, phase: 'player', log: ['⚔️ Recomeçando...'] },
          player: { ...gs.player, hp: Math.max(30, Math.floor(gs.player.maxHp * 0.5)) },
        });
      }
      return;
    }

    const cs = gs.combatState;
    if (!cs || cs.phase !== 'player') return;

    let newPlayer = { ...gs.player };
    let newEnemyHp = cs.enemyHp;
    const newLog = [...cs.log];
    let isShield = false;

    if (action === 'potion') {
      newPlayer.hp = clamp(newPlayer.hp + 40, 0, newPlayer.maxHp);
      newPlayer.potions -= 1;
      newLog.push(`🧪 Poção usada! +40 HP (${newPlayer.hp}/${newPlayer.maxHp})`);
    } else if (action === 'spell' && spellId) {
      const spell = SPELLS[spellId];
      if (!spell || newPlayer.magic < spell.cost) return;
      newPlayer.magic -= spell.cost;

      if (spell.id === 'protego') {
        isShield = true;
        newLog.push(`🛡️ Protego! Escudo ativado — próximo ataque será absorvido.`);
      } else {
        let dmg = spell.damage;
        const isWeakness = cs.enemy.weakness === spell.id;
        if (isWeakness) dmg = Math.floor(dmg * 1.8);
        newEnemyHp = Math.max(0, newEnemyHp - dmg);
        newLog.push(`✨ ${spell.name}${isWeakness ? ' [FRAQUEZA! +80%]' : ''} → ${dmg} dano. ${cs.enemy.name}: ${newEnemyHp} HP`);
      }
    }

    if (newEnemyHp <= 0) {
      const r = cs.enemy.reward;
      if (r.hp) newPlayer.hp = clamp(newPlayer.hp + r.hp, 0, newPlayer.maxHp);
      if (r.magic) newPlayer.magic = clamp(newPlayer.magic + r.magic, 0, newPlayer.maxMagic);
      if (r.housePoints) newPlayer.housePoints += r.housePoints;
      if (r.potions) newPlayer.potions += r.potions;
      newLog.push(`🏆 ${cs.enemy.name} derrotado! HP recuperado: +${r.hp ?? 0}`);
      updateGs({ player: newPlayer, combatState: { ...cs, enemyHp: 0, phase: 'victory', log: newLog } });
      return;
    }

    updateGs({ player: newPlayer, combatState: { ...cs, enemyHp: newEnemyHp, phase: 'enemy', log: newLog } });

    setTimeout(() => {
      setGs(prev => {
        const prevCs = prev.combatState;
        if (!prevCs) return prev;
        const log2 = [...prevCs.log];
        let newHp = prev.player.hp;

        if (isShield) {
          log2.push(`🛡️ Protego absorveu o ataque de ${prevCs.enemy.name}!`);
        } else {
          const dmg = randInt(prevCs.enemy.attackMin, prevCs.enemy.attackMax);
          newHp = clamp(prev.player.hp - dmg, 0, prev.player.maxHp);
          log2.push(`💥 ${prevCs.enemy.name} ataca! −${dmg} HP. Você: ${newHp}/${prev.player.maxHp}`);
        }

        const newP2 = { ...prev.player, hp: newHp };
        if (newHp <= 0) return { ...prev, player: newP2, combatState: { ...prevCs, phase: 'defeat' as const, log: log2 } };
        return { ...prev, player: newP2, combatState: { ...prevCs, phase: 'player' as const, log: log2 } };
      });
    }, 900);
  }

  function handleQuidditchDecision(optionIndex: number) {
    if (optionIndex === -1) { advanceChapter(); return; }

    const qs = gs.quidditchState!;
    const dec = qs.decisions[qs.currentDecision];
    const opt = dec.options[optionIndex];

    const newPlayer = { ...gs.player };
    newPlayer.housePoints = Math.max(0, newPlayer.housePoints + opt.housePointsEffect);
    if (opt.deviationIncrease) newPlayer.deviation = clamp(newPlayer.deviation + opt.deviationIncrease, 0, 100);

    const newResults = [...qs.results, opt.isCorrect];
    const nextDecision = qs.currentDecision + 1;
    const isDone = nextDecision >= qs.decisions.length;

    updateGs({
      player: newPlayer,
      quidditchState: { ...qs, currentDecision: nextDecision, results: newResults, phase: isDone ? 'complete' : 'playing' },
    });
  }

  // ── Render ────────────────────────────────────────────────────────────────

  const chapter = CHAPTERS[gs.currentChapter - 1];

  if (gs.gamePhase === 'intro') {
    return <IntroScreen onStart={startNewGame} onLoad={loadSave} saves={gs.saves} />;
  }
  if (gs.gamePhase === 'gameover') {
    return <GameOverScreen onRestart={() => updateGs({ gamePhase: 'intro' })} />;
  }
  if (gs.gamePhase === 'ending') {
    return <EndingScreen gs={gs} onRestart={() => updateGs({ gamePhase: 'intro' })} />;
  }

  return (
    <div style={{
      minHeight: '100vh', background: `linear-gradient(135deg, ${C.bg} 0%, #110020 100%)`,
      fontFamily: 'Georgia, serif', color: C.white,
    }}>
      <Header
        chapter={gs.currentChapter}
        title={chapter?.title ?? ''}
        onSave={() => updateGs({ gamePhase: 'save' })}
        onMenu={() => updateGs({ gamePhase: 'intro' })}
      />

      {gs.gamePhase === 'save' && (
        <SaveScreen gs={gs} onSave={saveGame} onClose={() => updateGs({ gamePhase: 'choice' })} />
      )}

      <div style={{
        display: 'flex', gap: 16, padding: 16,
        maxWidth: 1100, margin: '0 auto', alignItems: 'flex-start',
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <NarrativePanel
            emoji={chapter?.emoji ?? '⚡'}
            narrative={gs.currentNarrative}
            isLoading={gs.isLoading}
          />

          {gs.showingConsequence && gs.pendingChoiceConsequence && (
            <ConsequencePanel text={gs.pendingChoiceConsequence} onContinue={afterConsequence} />
          )}

          {!gs.showingConsequence && gs.gamePhase === 'choice' && chapter?.choices && (
            <ChoicePanel choices={chapter.choices} onChoice={handleChoice} disabled={gs.isLoading} />
          )}

          {gs.gamePhase === 'combat' && gs.combatState && (
            <CombatScreen gs={gs} onAction={handleCombatAction} />
          )}

          {gs.gamePhase === 'minigame' && gs.quidditchState && (
            <QuidditchScreen gs={gs} onDecision={handleQuidditchDecision} />
          )}
        </div>

        <SidePanel gs={gs} />
      </div>
    </div>
  );
}

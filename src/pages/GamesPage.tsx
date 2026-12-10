import React, { useState } from 'react';
import { Dices, Flame, Play, RotateCcw, Trophy, X } from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

type ActiveGame = null | 'ludo' | 'quiz' | 'memory';

const QUIZ_QUESTIONS = [
  {
    q: 'How many balls are bowled in a standard Cricket Over?',
    options: ['4 balls', '6 balls', '8 balls', '10 balls'],
    answer: 1,
  },
  {
    q: 'Sahwajpur Group ki tagline kya hai?',
    options: [
      'Code & Coffee Daily',
      'Ek Community, Hazaar Yaadein ❤️',
      'Always Online Network',
      'Play & Win Forever',
    ],
    answer: 1,
  },
  {
    q: 'Which shot is scored when the ball crosses the boundary rope without bouncing?',
    options: ['Four runs', 'Two runs', 'Six runs', 'No ball'],
    answer: 2,
  },
  {
    q: 'Which snack pairs best with Sahwajpur Main Market kulhad chai?',
    options: ['Hot Samosa & Bun Maska', 'Cold Cereal', 'Ice Popsicle', 'Dry Oats'],
    answer: 0,
  },
  {
    q: 'Who holds the record for the fastest ODI century (31 balls)?',
    options: ['Virat Kohli', 'AB de Villiers', 'Rohit Sharma', 'MS Dhoni'],
    answer: 1,
  },
];

const MEMORY_SYMBOLS = ['☕', '🏏', '🏮', '🎸', '📸', '🎲'];

export function GamesPage() {
  const { leaderboard, recordGameWin, currentUser } = useCommunity();
  const [activeGame, setActiveGame] = useState<ActiveGame>(null);

  // Ludo Sprint State
  const [playerPos, setPlayerPos] = useState(0);
  const [botPos, setBotPos] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [ludoWinner, setLudoWinner] = useState<string | null>(null);
  const [ludoStatus, setLudoStatus] = useState('Roll the dice to reach tile 20 first!');

  // Cricket Quiz State
  const [qIndex, setQIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  // Memory Game State
  const [cards, setCards] = useState<{ id: number; symbol: string; matched: boolean }[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const openLudo = () => {
    setPlayerPos(0);
    setBotPos(0);
    setDiceValue(null);
    setLudoWinner(null);
    setLudoStatus('Roll the dice to reach tile 20 first!');
    setActiveGame('ludo');
  };

  const rollLudoDice = () => {
    if (ludoWinner) return;
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);
    const nextPlayer = Math.min(20, playerPos + roll);
    setPlayerPos(nextPlayer);

    if (nextPlayer >= 20) {
      setLudoWinner('player');
      setLudoStatus(`You rolled ${roll} and reached Home! +150 pts`);
      recordGameWin('Ludo League', 150);
      return;
    }

    const botRoll = Math.floor(Math.random() * 6) + 1;
    const nextBot = Math.min(20, botPos + botRoll);
    setBotPos(nextBot);

    if (nextBot >= 20) {
      setLudoWinner('bot');
      setLudoStatus(`You rolled ${roll}, Bot rolled ${botRoll} and finished first!`);
    } else {
      setLudoStatus(`You rolled ${roll} (Tile ${nextPlayer}) · Bot rolled ${botRoll} (Tile ${nextBot})`);
    }
  };

  const openQuiz = () => {
    setQIndex(0);
    setQuizScore(0);
    setSelectedOpt(null);
    setQuizDone(false);
    setActiveGame('quiz');
  };

  const handleQuizAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const isCorrect = optIdx === QUIZ_QUESTIONS[qIndex].answer;
    const nextScore = isCorrect ? quizScore + 50 : quizScore;
    if (isCorrect) setQuizScore(nextScore);

    window.setTimeout(() => {
      if (qIndex < QUIZ_QUESTIONS.length - 1) {
        setQIndex((i) => i + 1);
        setSelectedOpt(null);
      } else {
        setQuizDone(true);
        if (nextScore > 0) recordGameWin('Desi Cricket Quiz', nextScore);
      }
    }, 650);
  };

  const openMemory = () => {
    const deck = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, idx) => ({ id: idx, symbol, matched: false }));
    setCards(deck);
    setFlipped([]);
    setMoves(0);
    setActiveGame('memory');
  };

  const handleFlipCard = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || cards[idx]?.matched) return;
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;
      if (cards[first].symbol === cards[second].symbol) {
        const updated = cards.map((c, i) =>
          i === first || i === second ? { ...c, matched: true } : c
        );
        setCards(updated);
        setFlipped([]);
        if (updated.every((c) => c.matched)) {
          recordGameWin('Memory Yaadein', 120);
        }
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const allMemoryMatched = cards.length > 0 && cards.every((c) => c.matched);

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
          Sahwajpur Games Zone
        </h1>
        <p className="text-sm text-secondary-text">
          Doston ke saath mini-games khelo aur Community Leaderboard par top rank pao
        </p>
      </div>

      {/* Playable Game Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-primary-soft border border-border-active flex items-center justify-center text-highlight">
              <Dices className="w-6 h-6" />
            </div>
            <h2 className="font-headline text-xl font-semibold text-main-text">
              Sahwajpur Ludo League
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              Quick 20-tile sprint match against Sahwajpur Bot. Roll sixes and reach home first for
              +150 points!
            </p>
          </div>
          <button
            type="button"
            onClick={openLudo}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play Ludo Sprint</span>
          </button>
        </article>

        <article className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-secondary-soft border border-secondary-accent/40 flex items-center justify-center text-secondary-accent">
              <Flame className="w-6 h-6" />
            </div>
            <h2 className="font-headline text-xl font-semibold text-main-text">
              Desi Cricket Quiz
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              5 fast-paced questions on cricket records and Sahwajpur adda trivia. Earn up to +250
              leaderboard points!
            </p>
          </div>
          <button
            type="button"
            onClick={openQuiz}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Quiz</span>
          </button>
        </article>

        <article className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-success-soft border border-success/30 flex items-center justify-center text-success">
              <Trophy className="w-6 h-6" />
            </div>
            <h2 className="font-headline text-xl font-semibold text-main-text">
              Memory Yaadein
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              Match all 6 pairs of Sahwajpur icons (chai, cricket, lanterns, guitar) in minimum
              moves!
            </p>
          </div>
          <button
            type="button"
            onClick={openMemory}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play Memory Match</span>
          </button>
        </article>
      </div>

      {/* Live Community Leaderboard */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-headline text-xl font-semibold text-main-text">
              Live Community Leaderboard
            </h2>
            <p className="text-xs text-secondary-text">
              Scores update immediately whenever you win a mini-game
            </p>
          </div>
          <Trophy className="w-5 h-5 text-warning" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle text-xs text-secondary-text">
                <th className="py-2.5 pr-4 font-semibold">Rank</th>
                <th className="py-2.5 pr-4 font-semibold">Player</th>
                <th className="py-2.5 pr-4 font-semibold">Favorite Game</th>
                <th className="py-2.5 pr-4 font-semibold text-right">Wins</th>
                <th className="py-2.5 font-semibold text-right">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, idx) => {
                const isMe = entry.handle === currentUser.handle;
                return (
                  <tr
                    key={entry.id}
                    className={`border-b border-border-subtle/60 last:border-b-0 ${
                      isMe ? 'bg-primary-soft/40' : ''
                    }`}
                  >
                    <td className="py-3 pr-4 font-mono text-sm font-semibold text-highlight tabular-nums">
                      #{idx + 1}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <SmartAvatar src={entry.avatar} name={entry.name} sizeClass="w-8 h-8" />
                        <div>
                          <div className="text-sm font-semibold text-main-text">{entry.name}</div>
                          <div className="font-mono text-[11px] text-muted-text">
                            {entry.handle}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-xs text-secondary-text">{entry.game}</td>
                    <td className="py-3 pr-4 text-right font-mono text-sm text-secondary-text tabular-nums">
                      {entry.wins}
                    </td>
                    <td className="py-3 text-right font-mono text-sm font-semibold text-main-text tabular-nums">
                      {entry.score.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Game Modal */}
      {activeGame && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-card-bg border border-border-subtle p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-xl font-semibold text-main-text">
                {activeGame === 'ludo'
                  ? 'Sahwajpur Ludo League'
                  : activeGame === 'quiz'
                  ? 'Desi Cricket Quiz'
                  : 'Memory Yaadein'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveGame(null)}
                aria-label="Close game"
                className="p-1.5 rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-hover"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeGame === 'ludo' && (
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-secondary-bg border border-border-subtle flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-highlight">You ({playerPos}/20)</span>
                    <span className="text-secondary-accent">Sahwajpur Bot ({botPos}/20)</span>
                  </div>
                  <div className="grid grid-cols-10 gap-1.5">
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((tile) => {
                      const hasPlayer = playerPos === tile;
                      const hasBot = botPos === tile;
                      return (
                        <div
                          key={tile}
                          className={`h-9 rounded-lg border text-[11px] font-mono flex items-center justify-center tabular-nums ${
                            hasPlayer && hasBot
                              ? 'bg-primary-accent text-white border-white'
                              : hasPlayer
                              ? 'bg-primary-solid text-white border-highlight'
                              : hasBot
                              ? 'bg-secondary-accent text-white border-secondary-tint'
                              : tile === 20
                              ? 'bg-success-soft text-success border-success/40'
                              : 'bg-card-bg text-muted-text border-border-subtle'
                          }`}
                        >
                          {hasPlayer ? 'YOU' : hasBot ? 'BOT' : tile}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="text-sm text-secondary-text text-center">{ludoStatus}</p>

                <div className="flex items-center justify-center gap-3">
                  {ludoWinner ? (
                    <button
                      type="button"
                      onClick={openLudo}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-solid text-white text-sm font-semibold"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Play Again</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={rollLudoDice}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold"
                    >
                      <Dices className="w-5 h-5" />
                      <span>{diceValue ? `Rolled ${diceValue} — Roll Again` : 'Roll Dice'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeGame === 'quiz' && (
              <div className="flex flex-col gap-4">
                {quizDone ? (
                  <div className="py-6 text-center flex flex-col items-center gap-3">
                    <Trophy className="w-10 h-10 text-warning" />
                    <div className="font-headline text-2xl font-bold text-main-text tabular-nums">
                      Score: {quizScore} / {QUIZ_QUESTIONS.length * 50}
                    </div>
                    <p className="text-sm text-secondary-text">
                      Shabash! Your points have been added to the Sahwajpur Leaderboard.
                    </p>
                    <button
                      type="button"
                      onClick={openQuiz}
                      className="px-5 py-2.5 rounded-xl bg-primary-solid text-white text-sm font-semibold"
                    >
                      Play Again
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-xs font-mono text-secondary-text tabular-nums">
                      <span>
                        Question {qIndex + 1} / {QUIZ_QUESTIONS.length}
                      </span>
                      <span className="text-highlight">Score: {quizScore}</span>
                    </div>
                    <h4 className="text-base font-semibold text-main-text">
                      {QUIZ_QUESTIONS[qIndex].q}
                    </h4>
                    <div className="flex flex-col gap-2">
                      {QUIZ_QUESTIONS[qIndex].options.map((opt, idx) => {
                        const isPicked = selectedOpt === idx;
                        const isCorrect = idx === QUIZ_QUESTIONS[qIndex].answer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleQuizAnswer(idx)}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                              selectedOpt === null
                                ? 'bg-secondary-bg border-border-subtle hover:border-primary-accent text-main-text'
                                : isCorrect
                                ? 'bg-success-soft border-success text-success'
                                : isPicked
                                ? 'bg-error-soft border-error text-error'
                                : 'bg-secondary-bg border-border-subtle text-muted-text'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}

            {activeGame === 'memory' && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs font-mono text-secondary-text tabular-nums">
                  <span>Moves: {moves}</span>
                  <span>
                    Matched: {cards.filter((c) => c.matched).length / 2} / {MEMORY_SYMBOLS.length}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {cards.map((card, idx) => {
                    const isOpen = card.matched || flipped.includes(idx);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => handleFlipCard(idx)}
                        className={`h-16 rounded-xl border text-2xl flex items-center justify-center transition-colors ${
                          card.matched
                            ? 'bg-success-soft border-success/40'
                            : isOpen
                            ? 'bg-primary-soft border-border-active'
                            : 'bg-secondary-bg border-border-subtle hover:bg-surface-hover'
                        }`}
                      >
                        {isOpen ? card.symbol : '?'}
                      </button>
                    );
                  })}
                </div>

                {allMemoryMatched && (
                  <div className="p-3 rounded-xl bg-success-soft border border-success/40 text-center text-sm font-semibold text-success">
                    All pairs matched in {moves} moves! +120 leaderboard points added.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

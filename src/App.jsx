
import { useRef, useState } from 'react';
import { ICONS } from './icons.js';

const FOODS = Object.keys(ICONS);

// SKY STARS
const SKY = Array.from({ length: 46 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  s: 4 + Math.random() * 10,
  d: Math.random() * 4,
  t: 2 + Math.random() * 3
}));

// CONFETTI
const CONF = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  s: 8 + Math.random() * 12,
  d: Math.random() * 3,
  t: 2.5 + Math.random() * 2.5,
  c: ['#ffd84a', '#ff7eb3', '#7fe0ff', '#6bc04b', '#ff9a3c'][i % 5]
}));

// CREATE AND SHUFFLE DECK
function makeDeck() {
  const deck = [...FOODS, ...FOODS].map((e, i) => ({
    id: i,
    e
  }));

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

// CARD COMPONENT
function Card({ card, show, done, state, onClick }) {
  const cls =
    'card' +
    (show ? ' show' : '') +
    (done ? ' done' : '') +
    (state ? ' ' + state : '');

  return (
    <button
      className={cls}
      onClick={(ev) => onClick(card.id, ev)}
      aria-label="card"
    >
      <div className="inner">

        <div className="face front">
          <span className="star qstar" />
        </div>

        <div
          className="face back"
          dangerouslySetInnerHTML={{
            __html: ICONS[card.e]
          }}
        />

      </div>
    </button>
  );
}

// MAIN APP COMPONENT
export default function App() {

  // STATES
  const [deck, setDeck] = useState(makeDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [result, setResult] = useState({
    ids: [],
    type: null
  });

  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [pop, setPop] = useState(false);

  const [floats, setFloats] = useState([]);
  const [bursts, setBursts] = useState([]);

  // REFERENCES
  const lock = useRef(false);
  const combo = useRef(0);
  const gen = useRef(0);

  // FLOATING SCORE EFFECT
  const addFloat = (text, x, y) => {
    const id = Math.random();

    setFloats((f) => [
      ...f,
      { id, text, x, y }
    ]);

    setTimeout(() => {
      setFloats((f) =>
        f.filter((q) => q.id !== id)
      );
    }, 1000);
  };

  // SPARK EFFECT
  const addBurst = (x, y) => {
    const parts = Array.from({ length: 8 }, (_, k) => {
      const a = (k * Math.PI) / 4;

      return {
        id: Math.random(),
        x,
        y,
        dx: Math.cos(a) * 70 + 'px',
        dy: Math.sin(a) * 70 + 'px'
      };
    });

    setBursts((b) => [
      ...b,
      ...parts
    ]);

    setTimeout(() => {
      setBursts((b) =>
        b.filter((p) => !parts.includes(p))
      );
    }, 900);
  };

  // CARD CLICK FUNCTION
  const onCard = (id, ev) => {

    if (
      lock.current ||
      flipped.includes(id) ||
      matched.includes(id)
    ) {
      return;
    }

    const next = [...flipped, id];

    setFlipped(next);

    if (next.length < 2) return;

    lock.current = true;

    setMoves((m) => m + 1);

    const myGen = gen.current;

    const [a, b] = next.map((i) =>
      deck.find((c) => c.id === i)
    );

    const rect = ev.currentTarget.getBoundingClientRect();

    // CHECK MATCH
    if (a.e === b.e) {

      // CORRECT MATCH
      const pts = 10 + combo.current * 5;

      combo.current += 1;

      setTimeout(() => {

        if (myGen !== gen.current) return;

        setResult({
          ids: next,
          type: 'good'
        });

        setScore((s) => s + pts);

        setPop(true);

        setTimeout(() => {
          setPop(false);
        }, 300);

        addFloat(
          '+' + pts,
          rect.left + rect.width / 2 - 14,
          rect.top
        );

        addBurst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );

      }, 400);

      setTimeout(() => {

        if (myGen !== gen.current) return;

        setMatched((m) => [
          ...m,
          ...next
        ]);

        setFlipped([]);

        setResult({
          ids: [],
          type: null
        });

        lock.current = false;

      }, 1100);

    } else {

      // WRONG MATCH
      combo.current = 0;

      setTimeout(() => {

        if (myGen !== gen.current) return;

        setResult({
          ids: next,
          type: 'bad'
        });

      }, 400);

      setTimeout(() => {

        if (myGen !== gen.current) return;

        setFlipped([]);

        setResult({
          ids: [],
          type: null
        });

        lock.current = false;

      }, 1500);
    }
  };

  // NEW GAME FUNCTION
  const newGame = () => {

    gen.current += 1;

    lock.current = false;
    combo.current = 0;

    setDeck(makeDeck());
    setFlipped([]);
    setMatched([]);

    setResult({
      ids: [],
      type: null
    });

    setMoves(0);
    setScore(0);
  };

  // GAME RESULTS
  const pairs = matched.length / 2;
  const won = pairs === FOODS.length;

  const rating =
    moves <= 16 ? 3 :
    moves <= 24 ? 2 : 1;

  // UI
  return (
    <div className="app">

      {/* BACKGROUND STARS */}
      <div className="sky">
        {SKY.map((s) => (
          <span
            key={s.id}
            className="star tw"
            style={{
              left: s.x + '%',
              top: s.y + '%',
              width: s.s,
              height: s.s,
              animationDelay: s.d + 's',
              animationDuration: s.t + 's'
            }}
          />
        ))}
      </div>

      {/* TITLE */}
      <div className="title">
        <span className="star sm" />
        Memory Game
        <span className="star sm" />
      </div>

      {/* GAME STATS */}
      <div className="stats">

        <div className="stat">
          <label>Moves</label>
          <b>{moves}</b>
        </div>

        <div className="sep" />

        <div className="stat">
          <label>Matches</label>
          <b>{pairs}</b>
          <small>/10</small>
        </div>

        <div className="sep" />

        <div className={'stat score' + (pop ? ' pop' : '')}>
          <label>Score</label>
          <b>{score}</b>
        </div>

      </div>

      {/* GAME GRID */}
      <div className="grid">
        {deck.map((c) => {

          const isDone = matched.includes(c.id);
          const show = isDone || flipped.includes(c.id);

          const state = result.ids.includes(c.id)
            ? result.type
            : null;

          return (
            <Card
              key={c.id}
              card={c}
              show={show}
              done={isDone}
              state={state}
              onClick={onCard}
            />
          );
        })}
      </div>

      {/* NEW GAME BUTTON */}
      <button className="btn" onClick={newGame}>
        New Game
      </button>

      {/* FLOATING SCORES */}
      {floats.map((f) => (
        <div
          key={f.id}
          className="float"
          style={{
            left: f.x,
            top: f.y
          }}
        >
          {f.text}
        </div>
      ))}

      {/* SPARK EFFECTS */}
      {bursts.map((b) => (
        <span
          key={b.id}
          className="star spark"
          style={{
            left: b.x,
            top: b.y,
            '--dx': b.dx,
            '--dy': b.dy
          }}
        />
      ))}

      {/* WIN SCREEN */}
      {won && (
        <div className="overlay">

          {/* CONFETTI */}
          <div className="confetti">
            {CONF.map((c) => (
              <span
                key={c.id}
                className="star"
                style={{
                  left: c.x + '%',
                  width: c.s,
                  height: c.s,
                  background: c.c,
                  animationDelay: c.d + 's',
                  animationDuration: c.t + 's'
                }}
              />
            ))}
          </div>

          {/* WIN CARD */}
          <div className="win">

            {/* STAR RATING */}
            <div className="rating">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={'star' + (i <= rating ? ' on' : '')}
                />
              ))}
            </div>

            <h2>You won!</h2>

            <p>Moves: {moves}</p>
            <p>Score: {score}</p>

            <button className="btn" onClick={newGame}>
              Play again
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

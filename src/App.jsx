import React, { useState, useMemo, useCallback } from "react";

const SUITS = [
  { symbol: "♠", color: "black" },
  { symbol: "♣", color: "black" },
  { symbol: "♥", color: "red" },
  { symbol: "♦", color: "red" },
];
const RANK_LABEL = { 11: "J", 12: "Q", 13: "K", 14: "A" };
const rankLabel = (r) => RANK_LABEL[r] || String(r);

function freshDeck() {
  const deck = [];
  let uid = 0;
  for (const suit of SUITS) {
    for (let rank = 2; rank <= 14; rank++) {
      deck.push({ id: uid++, rank, suit: suit.symbol, color: suit.color });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function CardFace({ card, dimmed }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 10,
        background: "linear-gradient(160deg,#fbf7ec,#f1e9d6)",
        border: "1px solid #c9b47a",
        boxShadow: "0 4px 10px rgba(0,0,0,0.45), inset 0 0 0 2px rgba(255,255,255,0.5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "6% 8%",
        color: card.color === "red" ? "#9e1b32" : "#1b1b1b",
        opacity: dimmed ? 0.55 : 1,
      }}
    >
      <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(0.7rem,3.5cqw,1.4rem)", lineHeight: 1 }}>
        {rankLabel(card.rank)}
        <div style={{ fontSize: "0.85em" }}>{card.suit}</div>
      </div>
      <div style={{ alignSelf: "center", flex: 1, width: "100%" }}>
        <CardCenter card={card} />
      </div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(0.7rem,3.5cqw,1.4rem)", lineHeight: 1, alignSelf: "flex-end", transform: "rotate(180deg)" }}>
        {rankLabel(card.rank)}
        <div style={{ fontSize: "0.85em" }}>{card.suit}</div>
      </div>
    </div>
  );
}

function PipGrid({ count, suit }) {
  const items = Array.from({ length: count });
  const fullRows = Math.floor(count / 2);
  const hasOdd = count % 2 === 1;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridAutoRows: "1fr",
        rowGap: "2%",
        columnGap: "4%",
        width: "78%",
        height: "100%",
        margin: "0 auto",
      }}
    >
      {items.map((_, i) => {
        const isOddCenter = hasOdd && i === count - 1;
        return (
          <div
            key={i}
            style={{
              gridColumn: isOddCenter ? "1 / span 2" : undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "clamp(0.55rem,3.4cqw,1.15rem)",
              lineHeight: 1,
              transform: i < fullRows ? "rotate(180deg)" : "none",
            }}
          >
            {suit}
          </div>
        );
      })}
    </div>
  );
}

function FaceCenter({ rank, suit }) {
  const letter = RANK_LABEL[rank];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "4%",
      }}
    >
      <div style={{ fontSize: "clamp(0.7rem,3.8cqw,1.2rem)" }}>{suit}</div>
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 900,
          fontSize: "clamp(1.6rem,9cqw,3rem)",
          lineHeight: 1,
          border: "2px solid currentColor",
          borderRadius: 8,
          padding: "2% 10%",
          opacity: 0.9,
        }}
      >
        {letter}
      </div>
      <div style={{ fontSize: "clamp(0.7rem,3.8cqw,1.2rem)", transform: "rotate(180deg)" }}>{suit}</div>
    </div>
  );
}

function CardCenter({ card }) {
  if (card.rank === 14) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
        <div style={{ fontSize: "clamp(1.6rem,8cqw,3.2rem)" }}>{card.suit}</div>
      </div>
    );
  }
  if (card.rank >= 11) {
    return <FaceCenter rank={card.rank} suit={card.suit} />;
  }
  return <PipGrid count={card.rank} suit={card.suit} />;
}

function CardBack() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 10,
        background:
          "repeating-linear-gradient(45deg,#1f3b2b,#1f3b2b 6px,#26483400 6px,#26483400 12px), radial-gradient(circle at 50% 50%, #2b5a3f, #12291c)",
        border: "2px solid #d4af37",
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "55%",
          height: "55%",
          borderRadius: "50%",
          border: "1.5px solid #d4af37",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#d4af37",
          fontSize: "clamp(0.9rem,4cqw,1.8rem)",
        }}
      >
        ♤
      </div>
    </div>
  );
}

function PlayingCard({ card, faceUp, w = 74, h = 104, dimmed, glow }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        perspective: 800,
        containerType: "size",
        filter: glow ? "drop-shadow(0 0 10px #d4af37)" : "none",
        transition: "filter 0.3s",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(.4,.2,.2,1)",
          transform: faceUp ? "rotateY(0deg)" : "rotateY(180deg)",
        }}
      >
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" }}>
          <CardFace card={card} dimmed={dimmed} />
        </div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <CardBack />
        </div>
      </div>
    </div>
  );
}

function GoldButton({ children, onClick, disabled, variant = "solid" }) {
  const solid = variant === "solid";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "10px 22px",
        borderRadius: 999,
        border: "1px solid #d4af37",
        background: solid ? "linear-gradient(180deg,#e7c65f,#b8912b)" : "transparent",
        color: solid ? "#1b1408" : "#e9d9a6",
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: 0.3,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        boxShadow: solid ? "0 3px 10px rgba(0,0,0,0.4)" : "none",
        transition: "transform 0.15s",
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

function Scoreboard({ players, activeIdx, drinkCounts }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "10px 14px",
      }}
    >
      {players.map((p, i) => (
        <div
          key={p.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            borderRadius: 999,
            background: i === activeIdx ? "rgba(212,175,55,0.22)" : "rgba(0,0,0,0.25)",
            border: i === activeIdx ? "1px solid #d4af37" : "1px solid rgba(255,255,255,0.12)",
            color: "#f1e9d6",
            fontFamily: "'Inter',sans-serif",
            fontSize: 13,
          }}
        >
          <span style={{ fontWeight: i === activeIdx ? 700 : 500 }}>{p.name}</span>
          <span style={{ color: "#d4af37", fontSize: 12 }}>🥃 {drinkCounts[p.id] || 0}</span>
        </div>
      ))}
    </div>
  );
}

function Overlay({ children }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15), rgba(0,0,0,0.55))",
        zIndex: 20,
      }}
    >
      <div
        style={{
          width: "min(420px, 92vw)",
          background: "linear-gradient(165deg, rgba(20,36,26,0.96), rgba(10,22,15,0.96))",
          border: "1px solid #d4af37",
          borderRadius: 18,
          padding: "22px 20px 26px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          textAlign: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}

const HEADER_FONT = "'Playfair Display', serif";

export default function Busfahrer() {
  const [phase, setPhase] = useState("setup");
  const [names, setNames] = useState(["", "", ""]);
  const [players, setPlayers] = useState([]);
  const [deck, setDeck] = useState([]);
  const [drinkCounts, setDrinkCounts] = useState({});

  const [round, setRound] = useState(0);
  const [turnIdx, setTurnIdx] = useState(0);
  const [pendingCard, setPendingCard] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [feedback, setFeedback] = useState("");

  const pyramidRows = [4, 3, 2, 1];
  const [pyramidCards, setPyramidCards] = useState([]);
  const [pyramidRevealed, setPyramidRevealed] = useState(0);
  const [handRemaining, setHandRemaining] = useState({});
  const [matchInfo, setMatchInfo] = useState(null);
  const [busfahrerId, setBusfahrerId] = useState(null);
  const [tieCandidates, setTieCandidates] = useState([]);

  const [busStack, setBusStack] = useState([]);
  const [busStreak, setBusStreak] = useState(0);
  const [busStreakBest, setBusStreakBest] = useState(0);
  const [busAnswered, setBusAnswered] = useState(false);
  const [busFeedback, setBusFeedback] = useState("");

  const activePlayerIdx = phase === "q1" ? turnIdx : phase === "bus" || phase === "busIntro" ? players.findIndex((p) => p.id === busfahrerId) : -1;

  const updateName = (i, v) => {
    const n = [...names];
    n[i] = v;
    setNames(n);
  };
  const addNameField = () => setNames([...names, ""]);
  const removeNameField = (i) => setNames(names.filter((_, idx) => idx !== i));

  const startGame = () => {
    const cleaned = names.map((n) => n.trim()).filter(Boolean);
    if (cleaned.length < 2) return;
    const newPlayers = cleaned.map((n, i) => ({ id: i, name: n }));
    const newDeck = freshDeck();
    setPlayers(newPlayers.map((p) => ({ ...p, cards: [] })));
    setDeck(newDeck);
    setDrinkCounts(Object.fromEntries(newPlayers.map((p) => [p.id, 0])));
    setRound(0);
    setTurnIdx(0);
    setPendingCard(null);
    setAnswered(false);
    setFeedback("");
    setPhase("q1");
    setTimeout(() => drawForTurn(newDeck, 0), 0);
  };

  const drawForTurn = (currentDeck, idxIntoDeck) => {
    setPendingCard(currentDeck[idxIntoDeck]);
  };

  const drawTopCard = useCallback(() => {
    setDeck((prev) => {
      const [top, ...rest] = prev;
      setPendingCard(top);
      return rest;
    });
  }, []);

  React.useEffect(() => {
    if (phase === "q1" && !pendingCard && !answered) {
      drawTopCard();
    }
  }, [phase, turnIdx, round, pendingCard, answered, drawTopCard]);

  const addDrink = (playerId, amount) => {
    setDrinkCounts((prev) => ({ ...prev, [playerId]: (prev[playerId] || 0) + amount }));
  };

  const questionText = [
    "Rot oder Schwarz?",
    "Höher oder tiefer als deine 1. Karte?",
    "Zwischen deinen ersten beiden Karten oder außerhalb?",
    "Am Ende mehr rote, mehr schwarze oder ausgeglichen?",
  ][round];

  const currentPlayer = players[turnIdx];

  const evaluateQ1 = (answer) => {
    if (!pendingCard || !currentPlayer) return;
    const own = currentPlayer.cards;
    let correct = false;
    if (round === 0) {
      correct = (answer === "red") === (pendingCard.color === "red");
    } else if (round === 1) {
      if (pendingCard.rank === own[0].rank) correct = false;
      correct = answer === "higher" ? pendingCard.rank > own[0].rank : pendingCard.rank < own[0].rank;
    } else if (round === 2) {
      const lo = Math.min(own[0].rank, own[1].rank);
      const hi = Math.max(own[0].rank, own[1].rank);
      const isBetween = pendingCard.rank > lo && pendingCard.rank < hi;
      correct = answer === "between" ? isBetween : !isBetween;
    } else if (round === 3) {
      const all = [...own, pendingCard];
      const reds = all.filter((c) => c.color === "red").length;
      const blacks = all.length - reds;
      const actual = reds === blacks ? "even" : reds > blacks ? "red" : "black";
      correct = answer === actual;
    }
    setLastCorrect(correct);
    setAnswered(true);
    if (!correct) {
      addDrink(currentPlayer.id, 1);
      setFeedback("Falsch! 1 Schluck.");
    } else {
      setFeedback("Richtig!");
    }
  };

  const nextTurn = () => {
    setPlayers((prev) =>
      prev.map((p, i) => (i === turnIdx ? { ...p, cards: [...p.cards, pendingCard] } : p))
    );
    setAnswered(false);
    setPendingCard(null);
    setFeedback("");
    setLastCorrect(null);

    if (turnIdx + 1 < players.length) {
      setTurnIdx(turnIdx + 1);
    } else if (round + 1 < 4) {
      setRound(round + 1);
      setTurnIdx(0);
    } else {
      setPhase("pyramidIntro");
    }
  };

  const setupPyramid = () => {
    const total = pyramidRows.reduce((a, b) => a + b, 0);
    const cards = deck.slice(0, total);
    setDeck((prev) => prev.slice(total));
    setPyramidCards(cards);
    setPyramidRevealed(0);
    const hr = {};
    players.forEach((p) => {
      hr[p.id] = p.cards.map((c) => c.rank);
    });
    setHandRemaining(hr);
    setMatchInfo(null);
    setPhase("pyramid");
  };

  const rowOfIndex = (idx) => {
    if (idx < 4) return 0;
    if (idx < 7) return 1;
    if (idx < 9) return 2;
    return 3;
  };

  const revealNextPyramidCard = () => {
    if (pyramidRevealed >= pyramidCards.length) return;
    const idx = pyramidRevealed;
    const card = pyramidCards[idx];
    const row = rowOfIndex(idx);
    const sips = row + 1;
    const hits = [];
    setHandRemaining((prev) => {
      const next = { ...prev };
      players.forEach((p) => {
        const hand = next[p.id];
        const pos = hand.indexOf(card.rank);
        if (pos !== -1) {
          hits.push(p.name);
          addDrink(p.id, sips);
          const newHand = [...hand];
          newHand.splice(pos, 1);
          next[p.id] = newHand;
        }
      });
      return next;
    });
    setMatchInfo({ card, sips, hits });
    setPyramidRevealed(idx + 1);
  };

  const finishPyramid = () => {
    const maxRemaining = Math.max(...players.map((p) => handRemaining[p.id]?.length ?? 0));
    const candidates = players.filter((p) => (handRemaining[p.id]?.length ?? 0) === maxRemaining);
    if (candidates.length === 1) {
      setBusfahrerId(candidates[0].id);
      setPhase("busIntro");
    } else {
      setTieCandidates(candidates);
      setPhase("tieBreak");
    }
  };

  const chooseBusfahrer = (id) => {
    setBusfahrerId(id);
    setPhase("busIntro");
  };

  const drawFrom = (source) => {
    const d = source.length > 0 ? source : freshDeck();
    return [d[0], d.slice(1)];
  };

  const startBusRow = () => {
    const drawn = drawFrom(deck);
    setDeck(drawn[1]);
    setBusStack([drawn[0]]);
    setBusStreak(0);
    setBusAnswered(false);
    setBusFeedback("");
    setPhase("bus");
  };

  const guessBus = (answer) => {
    const prevCard = busStack[busStack.length - 1];
    const drawn = drawFrom(deck);
    const nextCard = drawn[0];
    setDeck(drawn[1]);
    const correct =
      nextCard.rank !== prevCard.rank &&
      (answer === "higher" ? nextCard.rank > prevCard.rank : nextCard.rank < prevCard.rank);
    setBusStack((s) => [...s, nextCard]);
    setBusAnswered(true);
    if (correct) {
      const newStreak = busStreak + 1;
      setBusStreak(newStreak);
      setBusStreakBest((b) => Math.max(b, newStreak));
      if (newStreak >= 5) {
        setBusFeedback("Richtig! 5 in Folge geschafft 🎉");
      } else {
        setBusFeedback("Richtig!");
      }
    } else {
      const bf = players.find((p) => p.id === busfahrerId);
      const sips = busStreak + 1;
      addDrink(bf.id, sips);
      setBusStreak(0);
      setBusFeedback(`Falsch! ${sips} Schluck${sips > 1 ? "e" : ""}. Zurück auf Los.`);
    }
  };

  const continueBus = () => {
    if (busStreak >= 5) {
      setPhase("end");
      return;
    }
    setBusAnswered(false);
    setBusFeedback("");
  };

  const restartGame = () => {
    setPhase("setup");
    setNames(["", "", ""]);
    setPlayers([]);
    setDeck([]);
    setDrinkCounts({});
    setRound(0);
    setTurnIdx(0);
    setPendingCard(null);
    setAnswered(false);
    setFeedback("");
    setPyramidCards([]);
    setPyramidRevealed(0);
    setHandRemaining({});
    setMatchInfo(null);
    setBusfahrerId(null);
    setTieCandidates([]);
    setBusStack([]);
    setBusStreak(0);
    setBusStreakBest(0);
  };

  const feltStyle = {
    minHeight: "100vh",
    width: "100%",
    background:
      "radial-gradient(ellipse at 50% 0%, #1d4a34 0%, #12301f 55%, #0a1d13 100%)",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Inter', sans-serif",
    color: "#f1e9d6",
  };

  const railStyle = {
    position: "absolute",
    inset: 10,
    border: "10px solid transparent",
    borderRadius: 28,
    boxShadow: "inset 0 0 0 4px #7a5225, inset 0 0 40px rgba(0,0,0,0.5)",
    pointerEvents: "none",
  };

  return (
    <div style={feltStyle}>
      <style>{`
        * { box-sizing: border-box; }
        input::placeholder { color: #9c8f6f; }
      `}</style>
      <div style={railStyle} />

      <div style={{ position: "relative", zIndex: 1, padding: "26px 14px 60px", maxWidth: 620, margin: "0 auto" }}>
        <h1
          style={{
            fontFamily: HEADER_FONT,
            textAlign: "center",
            fontSize: "clamp(1.8rem,7vw,2.6rem)",
            letterSpacing: 2,
            color: "#e9d9a6",
            textShadow: "0 2px 10px rgba(0,0,0,0.6)",
            margin: "4px 0 2px",
          }}
        >
          ♠ BUSFAHRER ♥
        </h1>
        <p style={{ textAlign: "center", color: "#b7c9ba", fontSize: 13, marginTop: 0, marginBottom: 18 }}>
          {phase === "setup" ? "Wer sitzt am Tisch?" : phase === "pyramidIntro" || phase === "pyramid" ? "Pyramide" : phase === "busIntro" || phase === "bus" ? "Busfahrer" : phase === "end" ? "Spiel beendet!" : `Runde ${round + 1} von 4`}
        </p>

        {/* ------ SETUP SCREEN ------ */}
        {phase === "setup" && (
          <div style={{ textAlign: "center" }}>
            {names.map((n, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10, justifyContent: "center" }}>
                <input
                  value={n}
                  onChange={(e) => updateName(i, e.target.value)}
                  placeholder={`Spieler ${i + 1}`}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 8,
                    border: "1px solid #d4af37",
                    background: "rgba(0,0,0,0.35)",
                    color: "#f1e9d6",
                    fontFamily: "'Inter',sans-serif",
                    fontSize: 14,
                    width: 180,
                  }}
                />
                {names.length > 2 && (
                  <button onClick={() => removeNameField(i)} style={{ background: "none", border: "none", color: "#c0392b", cursor: "pointer", fontSize: 18, padding: "0 6px" }}>✕</button>
                )}
              </div>
            ))}
            <button
              onClick={addNameField}
              style={{
                background: "none",
                border: "1px dashed #d4af37",
                borderRadius: 8,
                color: "#d4af37",
                padding: "8px 18px",
                cursor: "pointer",
                fontFamily: "'Inter',sans-serif",
                fontSize: 13,
                marginBottom: 18,
              }}
            >
              + Spieler hinzufügen
            </button>
            <br />
            <GoldButton onClick={startGame} disabled={names.filter((n) => n.trim()).length < 2}>
              Spiel starten
            </GoldButton>
          </div>
        )}

        {/* ------ PHASE 1: Q&A ------ */}
        {phase === "q1" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 14 }}>
              {players.map((p, i) => (
                <div key={p.id} style={{
                  display: "inline-flex", alignItems: "center", gap: 6, margin: "0 10px",
                  padding: "6px 10px", borderRadius: 999, fontSize: 13, color: "#f1e9d6",
                  background: i === turnIdx ? "rgba(212,175,55,0.22)" : "rgba(0,0,0,0.25)",
                  border: i === turnIdx ? "1px solid #d4af37" : "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "'Inter',sans-serif",
                }}>
                  <span style={{ fontWeight: i === turnIdx ? 700 : 500 }}>{p.name}</span>
                  <span style={{ fontSize: 11, color: "#b7c9ba" }}>{p.cards.length} Karte{p.cards.length !== 1 ? "n" : ""}</span>
                </div>
              ))}
            </div>

            <div style={{ margin: "20px 0", display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
              {currentPlayer && currentPlayer.cards.map((c, i) => (
                <PlayingCard key={i} card={c} faceUp={true} dimmed={false} />
              ))}
              {pendingCard && (
                <PlayingCard key="pending" card={pendingCard} faceUp={answered} glow={!answered} />
              )}
              {!pendingCard && !answered && (
                <PlayingCard key="back" card={{ rank: 0, suit: "", color: "black" }} faceUp={false} />
              )}
            </div>

            {!answered && pendingCard && (
              <>
                <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, margin: "12px 0 6px" }}>{questionText}</p>
                {round === 0 && (
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <GoldButton onClick={() => evaluateQ1("red")}>🔴 Rot</GoldButton>
                    <GoldButton onClick={() => evaluateQ1("black")}>⚫ Schwarz</GoldButton>
                  </div>
                )}
                {round === 1 && (
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <GoldButton onClick={() => evaluateQ1("higher")}>⬆ Höher</GoldButton>
                    <GoldButton onClick={() => evaluateQ1("lower")}>⬇ Tiefer</GoldButton>
                  </div>
                )}
                {round === 2 && (
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <GoldButton onClick={() => evaluateQ1("between")}>↔ Zwischen</GoldButton>
                    <GoldButton onClick={() => evaluateQ1("outside")}>↗ Außerhalb</GoldButton>
                  </div>
                )}
                {round === 3 && (
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <GoldButton onClick={() => evaluateQ1("red")}>🔴 Mehr Rot</GoldButton>
                    <GoldButton onClick={() => evaluateQ1("black")}>⚫ Mehr Schwarz</GoldButton>
                    <GoldButton onClick={() => evaluateQ1("even")}>⚖ Ausgeglichen</GoldButton>
                  </div>
                )}
              </>
            )}

            {answered && (
              <div style={{ marginTop: 12 }}>
                <p style={{
                  fontSize: 17, fontWeight: 700, fontFamily: "'Playfair Display',serif",
                  background: lastCorrect ? "rgba(0,128,0,0.2)" : "rgba(200,0,0,0.2)",
                  display: "inline-block", padding: "6px 16px", borderRadius: 8,
                }}>
                  {feedback}
                </p>
                <br />
                <GoldButton onClick={nextTurn} variant="solid">Weiter</GoldButton>
              </div>
            )}
          </div>
        )}

        {/* ------ PYRAMID INTRO ------ */}
        {phase === "pyramidIntro" && (
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, marginBottom: 20 }}>
              Die Pyramide beginnt!<br />Schlucke pro Treffer: Reihe 1 = 1, Reihe 4 = 4.
            </p>
            <GoldButton onClick={setupPyramid}>Pyramide aufdecken</GoldButton>
          </div>
        )}

        {/* ------ PYRAMID ------ */}
        {phase === "pyramid" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 16 }}>
              {pyramidCards.length > 0 && (() => {
                const rows = [[], [], [], []];
                let idx = 0;
                for (let r = 3; r >= 0; r--) {
                  const count = pyramidRows[r];
                  for (let i = 0; i < count; i++) {
                    rows[r].push({ ...pyramidCards[idx], globalIdx: idx });
                    idx++;
                  }
                }
                return rows.map((row, ri) => (
                  <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 8 }}>
                    {row.map((card) => (
                      <PlayingCard
                        key={card.globalIdx}
                        card={card}
                        faceUp={card.globalIdx < pyramidRevealed}
                        w={64}
                        h={90}
                        dimmed={card.globalIdx >= pyramidRevealed}
                        glow={matchInfo && card.globalIdx === pyramidRevealed - 1}
                      />
                    ))}
                  </div>
                ));
              })()}
            </div>

            {matchInfo && (
              <div style={{ margin: "10px 0", fontFamily: "'Inter',sans-serif", fontSize: 14 }}>
                <p style={{ margin: "4px 0" }}>
                  {rankLabel(matchInfo.card.rank)}{matchInfo.card.suit} — {matchInfo.sips} Schluck{matchInfo.sips > 1 ? "e" : ""} pro Treffer
                </p>
                {matchInfo.hits.length > 0 ? (
                  <p style={{ margin: "4px 0", color: "#e74c3c" }}>{matchInfo.hits.join(", ")} muss{matchInfo.hits.length > 1 ? "en" : ""} trinken!</p>
                ) : (
                  <p style={{ margin: "4px 0", color: "#2ecc71" }}>Niemand getroffen!</p>
                )}
              </div>
            )}

            {pyramidRevealed < pyramidCards.length ? (
              <GoldButton onClick={revealNextPyramidCard}>Nächste Karte aufdecken</GoldButton>
            ) : (
              <div>
                <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, margin: "16px 0 8px" }}>
                  Pyramide beendet! Wer hat die meisten Karten übrig?
                </p>
                <GoldButton onClick={finishPyramid}>Busfahrer ermitteln</GoldButton>
              </div>
            )}
          </div>
        )}

        {/* ------ TIEBREAK ------ */}
        {phase === "tieBreak" && (
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, marginBottom: 14 }}>
              Unentschieden! Wer wird Busfahrer?
            </p>
            {tieCandidates.map((p) => (
              <div key={p.id} style={{ marginBottom: 8 }}>
                <GoldButton onClick={() => chooseBusfahrer(p.id)}>{p.name}</GoldButton>
              </div>
            ))}
          </div>
        )}

        {/* ------ BUS INTRO ------ */}
        {phase === "busIntro" && (
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, marginBottom: 6 }}>
              {players.find((p) => p.id === busfahrerId)?.name} ist Busfahrer!
            </p>
            <p style={{ color: "#b7c9ba", fontSize: 14, marginBottom: 16 }}>
              5 richtige Vorhersagen in Folge = gewonnen.<br />Falsch = trinken + zurück auf 0.
            </p>
            <GoldButton onClick={startBusRow}>Los geht's!</GoldButton>
          </div>
        )}

        {/* ------ BUS PHASE ------ */}
        {phase === "bus" && (
          <div style={{ textAlign: "center" }}>
            <Scoreboard players={players} activeIdx={activePlayerIdx} drinkCounts={drinkCounts} />

            <div style={{ display: "flex", justifyContent: "center", gap: 8, margin: "16px 0", flexWrap: "wrap" }}>
              {busStack.map((c, i) => (
                <PlayingCard key={i} card={c} faceUp={true} w={58} h={82} dimmed={i < busStack.length - 1} glow={i === busStack.length - 1} />
              ))}
            </div>

            <div style={{ margin: "10px 0", fontSize: 14, color: "#b7c9ba" }}>
              Richtige in Folge: {busStreak} / 5 &nbsp;|&nbsp; Beste: {busStreakBest}
            </div>

            {!busAnswered && (
              <div>
                <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, margin: "8px 0" }}>
                  Die nächste Karte ist ...
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <GoldButton onClick={() => guessBus("higher")}>⬆ Höher</GoldButton>
                  <GoldButton onClick={() => guessBus("lower")}>⬇ Tiefer</GoldButton>
                </div>
              </div>
            )}

            {busAnswered && (
              <div style={{ marginTop: 12 }}>
                <p style={{
                  fontSize: 16, fontWeight: 700, fontFamily: "'Playfair Display',serif",
                  background: busStreak > 0 || busStreakBest >= 5 ? "rgba(0,128,0,0.2)" : "rgba(200,0,0,0.2)",
                  display: "inline-block", padding: "6px 16px", borderRadius: 8,
                }}>
                  {busFeedback}
                </p>
                <br />
                <GoldButton onClick={continueBus}>
                  {busStreak >= 5 ? "Spiel beenden" : "Weiter"}
                </GoldButton>
              </div>
            )}
          </div>
        )}

        {/* ------ END ------ */}
        {phase === "end" && (
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontFamily: HEADER_FONT, color: "#d4af37", fontSize: "clamp(1.4rem,5vw,2rem)", marginBottom: 8 }}>
              🎉 Busfahrer entkommen! 🎉
            </h2>
            <p style={{ fontSize: 15, color: "#b7c9ba", marginBottom: 6 }}>
              {players.find((p) => p.id === busfahrerId)?.name} hat 5 in Folge geschafft
            </p>
            <Scoreboard players={players} activeIdx={-1} drinkCounts={drinkCounts} />
            <div style={{ marginTop: 20 }}>
              <GoldButton onClick={restartGame}>Neues Spiel</GoldButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

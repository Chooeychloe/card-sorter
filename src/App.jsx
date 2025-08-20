import { useState } from "react";
import Pile from "./components/Pile";
import { generateDeck, shuffle, suits } from "./utils/deck";
import FinalDeck from "./components/FinalDeck";

function setupGame() {
  return {
    deck: shuffle(generateDeck()),
    Diamond: [],
    Heart: [],
    Spade: [],
    Club: [],
    temp: [],
    sortedSuit: [],
    currentSmallest: null,
    currentSuit: null,
    phase: "distribute",
    finished: false,
  };
}

export default function App() {
  const [state, setState] = useState(setupGame);

  function nextMove() {
    const newState = { ...state };

    // STEP 1: DISTRIBUTE PHASE
    if (newState.phase === "distribute") {
      if (newState.deck.length === 0) {
        newState.phase = "sort";
        newState.currentSuit = "Diamond";
      } else {
        const card = newState.deck.pop();
        newState[card.suit].push(card);
      }
    }

    // STEP 2: SORT PHASE
    else if (newState.phase === "sort") {
      const suit = newState.currentSuit;
      const pile = newState[suit];

      if (pile.length === 0 && newState.currentSmallest === null) {
        newState[suit] = newState.sortedSuit;
        newState.sortedSuit = [];

        const nextIndex = suits.indexOf(suit) + 1;
        if (nextIndex < suits.length) {
          newState.currentSuit = suits[nextIndex];
        } else {
          newState.phase = "done";
          newState.finished = true;
        }
      } else {
        if (newState.temp.length === 0 && newState.currentSmallest === null) {
          newState.currentSmallest = pile.pop();
        } else if (pile.length > 0) {
          const card = pile.pop();
          if (card.rank < newState.currentSmallest.rank) {
            newState.temp.push(newState.currentSmallest);
            newState.currentSmallest = card;
          } else {
            newState.temp.push(card);
          }
        } else if (pile.length === 0 && newState.currentSmallest !== null) {
          newState.sortedSuit.push(newState.currentSmallest);
          newState.currentSmallest = null;

          while (newState.temp.length > 0) {
            pile.push(newState.temp.pop());
          }
        }
      }
    }

    setState(newState);
  }

  function restart() {
    setState(setupGame());
  }

  return (
    <div className="p-6 text-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        Card Sorter
      </h1>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={nextMove}
          disabled={state.finished}
          className="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600 disabled:bg-gray-400"
        >
          {state.finished ? "Done Sorting!" : "Sort Next Card"}
        </button>
        <button
          onClick={restart}
          className="px-4 py-2 bg-green-500 text-white rounded shadow hover:bg-green-600"
        >
          Reshuffle
        </button>
      </div>

      {state.finished ? (
        <div>
          <div className="flex justify-center mb-6">
            <Pile cards={state.deck} title="Main Deck" pile />
          </div>

          <div className="grid grid-cols-4 gap-6 justify-center">
            {suits.map((suit) => (
              <Pile key={suit} cards={state[suit]} title={suit} />
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-center mb-12">
            <Pile cards={state.deck} title="Main Deck" pile />
          </div>

          <div className="grid grid-cols-7 gap-6 justify-center">
            {suits.map((suit) => (
              <Pile key={suit} cards={state[suit]} title={suit} />
            ))}
            <Pile cards={state.temp} title="Temp" />
            <Pile cards={state.sortedSuit} title="Sorted Suit" />
            {state.currentSmallest && (
              <Pile cards={[state.currentSmallest]} title="Current Smallest" />
            )}
          </div>
        </div>
      )}
      {state.finished && (
        <div className="mt-12">
          <FinalDeck />
        </div>
      )}
    </div>
  );
}

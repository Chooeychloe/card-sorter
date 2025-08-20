import { motion, AnimatePresence } from "framer-motion";
import { suits, generateDeck } from "../utils/deck";

export default function FinalDeck() {
  const sortedDeck = generateDeck().sort((a, b) => {
    if (a.suit === b.suit) {
      return a.rank - b.rank;
    }
    return suits.indexOf(a.suit) - suits.indexOf(b.suit);
  });

  const getSuitSymbol = (suit) => {
    switch (suit) {
      case "Diamond":
        return "♦";
      case "Heart":
        return "♥";
      case "Spade":
        return "♠";
      case "Club":
        return "♣";
      default:
        return "";
    }
  };

  const getSuitColor = (suit) =>
    suit === "Diamond" || suit === "Heart" ? "text-red-600" : "text-black";

  return (
    <div className="border rounded-lg p-4 bg-gray-100 shadow w-40 mx-auto">
      <h2 className="text-lg font-bold mb-2 text-center">Final Sorted Deck</h2>

      <div className="relative w-16 h-[600px] mx-auto">
        <AnimatePresence>
          {sortedDeck.map((card, idx) => (
            <motion.div
              key={`${card.suit}-${card.rank}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: idx * 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.01 }}
              className={`absolute left-0 w-16 h-24 border rounded-lg shadow bg-white flex flex-col justify-between p-1 ${getSuitColor(
                card.suit
              )}`}
            >
              <span className="text-xs font-bold">{card.label}</span>
              <span className="text-lg self-center">
                {getSuitSymbol(card.suit)}
              </span>
              <span className="text-xs font-bold self-end">{card.label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

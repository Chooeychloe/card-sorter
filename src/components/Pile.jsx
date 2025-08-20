import { motion, AnimatePresence } from "framer-motion";

export default function Pile({ cards, title, pile = false }) {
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

  const renderAnimatedCard = (card, idx) => (
    <motion.div
      key={idx}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, delay: idx * 0.05 }}
      className={`w-16 h-24 border rounded-lg shadow flex flex-col justify-between p-1 bg-white ${getSuitColor(
        card.suit
      )}`}
    >
      <span className="text-xs font-bold">{card.label}</span>
      <span className="text-lg self-center">{getSuitSymbol(card.suit)}</span>
      <span className="text-xs font-bold self-end">{card.label}</span>
    </motion.div>
  );

  const renderInstantCard = (card, idx) => (
    <div
      key={idx}
      className={`w-16 h-24 border rounded-lg shadow flex flex-col justify-between p-1 bg-white ${getSuitColor(
        card.suit
      )}`}
    >
      <span className="text-xs font-bold">{card.label}</span>
      <span className="text-lg self-center">{getSuitSymbol(card.suit)}</span>
      <span className="text-xs font-bold self-end">{card.label}</span>
    </div>
  );

  return (
    <div className="border rounded-lg p-2 bg-gray-100 shadow w-32 text-center">
      <h2 className="font-semibold mb-2">{title}</h2>
      {pile && cards.length > 1 && (
        <div className="text-xs text-gray-800 m-1">{cards.length} cards</div>
      )}

      <div className="flex justify-center">
        {pile ? (
          cards.length > 0 ? (
            <div className="relative w-16 h-24">
              {renderInstantCard(cards[cards.length - 1], cards.length - 1)}
            </div>
          ) : (
            <div className="italic text-gray-400">Empty</div>
          )
        ) : cards.length > 0 ? (
          <div className="flex flex-col gap-1 overflow-y-auto max-h-96">
            <AnimatePresence>
              {cards.map((card, idx) => renderAnimatedCard(card, idx))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="italic text-gray-400">Empty</div>
        )}
      </div>
    </div>
  );
}

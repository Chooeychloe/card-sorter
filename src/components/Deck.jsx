import Card from "./Card";

export default function Deck({ deck }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
      {deck.map((card, index) => (
        <Card key={index} suit={card.suit} rank={card.label} />
      ))}
    </div>
  );
}

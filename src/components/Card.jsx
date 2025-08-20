import { suitSymbols } from "../utils/deck";

export default function Card({ suit, rank }) {
  const symbol = suitSymbols[suit];
  const isRed = suit === "Diamond" || suit === "Heart";

  return (
    <div
      className={`border rounded p-2 shadow w-14 h-20 flex flex-col items-center justify-center font-bold ${
        isRed ? "text-red-600" : "text-black"
      } bg-white`}
    >
      <div>{rank}</div>
      <div className="text-xl">{symbol}</div>
    </div>
  );
}

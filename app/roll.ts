export default function RollDice() {
  const min = 1;
  const max = 6;
  const number = Math.floor(Math.random() * (max + 1 - min) + min);
  return number;
}

export default function RollDice() {
  const min = 1;
  const max = 6;
  const number = Math.floor(Math.random() * (max - min) + min);
  return number;
}

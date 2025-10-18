import { Text, Button, View, StyleSheet } from "react-native";
import RollDice from "./roll";
import { useState } from "react";

export default function Index() {
  const [rolledAmount, setRolledAmount] = useState<Number | String>(
    "Roll the Dice!",
  );
  function RollAmount() {
    const amount = RollDice();
    setRolledAmount(amount);
  }
  return (
    <View style={style.view}>
      <Text>{String(rolledAmount)}</Text>
      <Button onPress={RollAmount} title="Roll!" />
    </View>
  );
}

const style = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 30,
  },
});

import { Text, Pressable, View, StyleSheet } from "react-native";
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
    <View style={styles.view}>
      <Text style={styles.roll}>{String(rolledAmount)}</Text>
      <Pressable style={styles.button} onPress={RollAmount}>
        <Text style={styles.button_text}>Roll!</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eff1f5",
  },
  button: {
    padding: 50
  },
  button_text: {
    color: "#7287fd",
    fontSize: 40,
  },
  roll: {
    color: "#4c4f69",
    fontSize: 30,
  },
});

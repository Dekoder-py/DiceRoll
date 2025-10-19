import { Text, Pressable, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import RollDice from "./roll";
import { useState } from "react";
import { ImageSourcePropType } from "react-native";

const diceImages: Record<number, ImageSourcePropType> = {
  1: require("./assets/dice1.png"),
  2: require("./assets/dice2.png"),
  3: require("./assets/dice3.png"),
  4: require("./assets/dice4.png"),
  5: require("./assets/dice5.png"),
  6: require("./assets/dice6.png"),
};

export default function Index() {
  const [currentImage, setCurrentImage] = useState(diceImages[1]);
  function RollAmount() {
    const amount = RollDice();
    setCurrentImage(diceImages[amount]);
  }
  return (
    <View style={styles.view}>
      <Image source={currentImage} style={styles.image} />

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
    padding: 10,
    backgroundColor: "#bcc0cc",
  },
  button_text: {
    color: "#4c4f69",
    fontSize: 40,
  },
  image: {
    marginBottom: 50,
    width: 80,
    height: 80,
    borderColor: "#000000",
    borderStyle: "solid",
    borderWidth: 2,
  },
});

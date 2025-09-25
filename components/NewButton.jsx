import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";

function NewButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#7535C0",
    paddingVertical: 18,
    borderRadius: 10,
    margin: 20,
    marginBottom:50
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
});

export default NewButton;

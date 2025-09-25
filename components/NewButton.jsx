import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { RFValue } from "react-native-responsive-fontsize";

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
    paddingVertical: RFValue(18),
    borderRadius: RFValue(10),
    margin: RFValue(20),
    marginBottom:RFValue(40)
  },
  buttonText: {
    color: "white",
    fontSize: RFValue(14),
    textAlign: "center",
    fontWeight: "600",
  },
});

export default NewButton;

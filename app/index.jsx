import { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import bg from "../assets/bg.png";
import NewButton from "../components/NewButton";
import { useRouter } from "expo-router";
import { useFonts } from "expo-font";
import { RFValue } from "react-native-responsive-fontsize";

export default function Index() {
  const [fontsLoaded] = useFonts({
    MyFontRegular: require("../assets/fonts/HankenGrotesk-Regular.ttf"),
  });
  const router = useRouter();
  const genders = ["Male", "Female", "Prefer not to say"];
  const [selectedGender, setSelectedGender] = useState("Male");

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Background */}
      <Image source={bg} style={styles.bgImage} />

      <View style={styles.topBar}>
        <Pressable onPress={() => console.log("Back pressed")}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </Pressable>

        <View style={styles.progressContainer}>
          <View style={[styles.progressFill, { width: "50%" }]} />
        </View>

        <Pressable onPress={() => console.log("Skip pressed")}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.overlay}>
        <Text style={styles.text}>
          Thanks, <Text style={styles.nameText}>Garvitraj</Text>
        </Text>
        <Text style={styles.subText}>
          In order to personalise the prediction, help us out with your gender.
        </Text>

        {/* Gender Selection */}
        <View style={styles.genderSelection}>
          <Text style={styles.heading}>SELECT YOUR GENDER</Text>
          {genders.map((gender, index) => (
            <Pressable
              key={index}
              style={[
                styles.gender,
                selectedGender === gender && styles.selectedGender,
              ]}
              onPress={() => setSelectedGender(gender)}
            >
              <Text style={styles.genderText}>{gender}</Text>
              {selectedGender === gender && (
                <Feather name="check-circle" size={24} color="#B378F9" />
              )}
            </Pressable>
          ))}
        </View>
      </View>

      <NewButton text="Next" onPress={() => router.push("/home")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#16082eff",
  },
  bgImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: RFValue(10),
    paddingTop: RFValue(40),
    marginBottom: RFValue(10),
  },
  progressContainer: {
    flex: 1,
    height: RFValue(6),
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: RFValue(3),
    marginHorizontal: RFValue(80),
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "white",
  },
  skipText: {
    color: "white",
    fontSize: RFValue(12),
    fontFamily:"MyFontRegular"
  },
  overlay: {
    flex: 1,
    padding: RFValue(16),
    justifyContent: "flex-start",
  },
  text: {
    color: "#9E96AB",
    fontSize: RFValue(16),
    marginBottom: RFValue(4),
    fontFamily: "MyFontRegular",
  },
  subText: {
    color: "#9E96AB",
    fontSize: RFValue(16),
    marginBottom: RFValue(30),
    lineHeight: RFValue(20),
    fontFamily: "MyFontRegular",
  },
  nameText: {
    color: "white",
    fontSize: RFValue(16),
    fontWeight: "bold",
    fontFamily: "MyFontRegular",
  },
  heading: {
    color: "#B378F9",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: RFValue(8),
    fontFamily: "MyFontRegular",
  },
  genderSelection: {
    gap: RFValue(12),
  },
  gender: {
    backgroundColor: "#1E1233",
    paddingVertical: RFValue(20),
    paddingHorizontal: RFValue(24),
    borderRadius: RFValue(10),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedGender: {
    backgroundColor: "#3D2464",
    borderWidth: 1,
    borderColor: "#B378F9",
  },
  genderText: {
    color: "white",
    fontSize: RFValue(14),
    fontFamily: "MyFontRegular",
  },
});

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from "react-native";
import React from "react";
import bg from "../assets/bg.png";
import NewButton from "../components/NewButton";
import aries from "../assets/Aries.png";
import { useFonts } from "expo-font";
import detailcardbg from "../assets/detailcardbg.png";
import { RFValue } from "react-native-responsive-fontsize";

export default function Home() {
  const [fontsLoaded] = useFonts({
    HeaderFontRegular: require("../assets/fonts/Baskervville-Regular.ttf"),
    MyFontRegular: require("../assets/fonts/Baskervville-Regular.ttf"),
  });

  if (!fontsLoaded) return null;

  const bigThreeCards = [
    {
      id: 1,
      title: "Aries",
      subtitle: "Sun shine",
      image: aries,
    },
    {
      id: 2,
      title: "Sagittarius",
      subtitle: "Moon shine",
      image: aries,
    },
    {
      id: 3,
      title: "Aries",
      subtitle: "Ascendant",
      image: aries,
    },
  ];

  const detailCards = [
    {
      id: 1,
      image: aries,
      text: "Sun Sign is the core of who you are - your goals, what drives you, and your sense of self.",
    },
    {
      id: 2,
      image: aries,
      text: "Moon Sign is your emotional side - your feelings, instincts, and how you react to things.",
    },
    {
      id: 3,
      image: aries,
      text: "Ascendant is the core of who you are - your goals, what drives you, and your sense of self.",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Background */}
      <Image source={bg} style={styles.bgImage} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.overlay}>
          <View style={styles.title}>
            <Text style={styles.subtitle}>Hi Garvitraj, </Text>
            <Text style={styles.subtitle}>
              here is your Big 3
            </Text>
          </View>

          <Text style={styles.description}>
            The three fundamental pillars of your astrological profile are your
            Sun sign, Moon sign, and Ascendant. Together, these are known as
            your 'Big Three'.
          </Text>

          <View style={styles.cardsContainer}>
            {bigThreeCards.map((card) => (
              <View key={card.id} style={styles.card}>
                <Image source={card.image} style={styles.cardImage} />
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.detailsWrapper}>
          {detailCards.map((item) => (
            <ImageBackground
              key={item.id}
              source={detailcardbg}
              style={styles.detailSection}
              imageStyle={styles.detailBg}
            >
              <View style={styles.detailContent}>
                <Image source={item.image} style={styles.detailIcon} />
                <Text style={styles.detailText}>{item.text}</Text>
              </View>
            </ImageBackground>
          ))}
        </View>
      </ScrollView>

      <NewButton text="Know more" onPress={() => {}} />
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
  overlay: {
    marginTop: RFValue(30),
    paddingHorizontal: RFValue(18),
    gap: RFValue(10),
  },
  title: {
    marginBottom: RFValue(10),
    fontFamily: "HeaderFontRegular",
  },
  greeting: {
    fontSize: RFValue(32),
    color: "white",
    fontFamily: "HeaderFontRegular",
  },
  subtitle: {
    fontSize: RFValue(30),
    color: "white",
    fontFamily: "HeaderFontRegular",
    marginTop: RFValue(-8),
  },
  description: {
    color: "#847997",
    fontSize: RFValue(14),
    marginBottom: RFValue(20),
    fontFamily: "MyFontRegular",
    lineHeight: RFValue(20),
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: RFValue(20),
    gap: RFValue(10),
  },
  card: {
    flex: 1,
    backgroundColor: "#3D2464",
    paddingVertical: RFValue(16),
    paddingHorizontal: RFValue(12),
    borderRadius: RFValue(16),
    alignItems: "center",
    borderWidth: RFValue(1),
    borderColor: "#B378F9",
  },
  cardImage: {
    width: RFValue(30),
    height: RFValue(30),
    resizeMode: "contain",
  },
  cardTitle: {
    color: "white",
    fontSize: RFValue(14),
    fontFamily: "HeaderFontRegular",
    marginTop: RFValue(8),
    fontWeight: "600",
    textAlign: "center",
  },
  cardSubtitle: {
    color: "#9E96AB",
    fontSize: RFValue(11),
    fontFamily: "MyFontRegular",
    marginTop: RFValue(4),
    textAlign: "center",
  },
  detailSection: {
    width: "100%",
    marginBottom: RFValue(16),
    overflow: "hidden",
  },
  detailBg: {
    resizeMode: "cover",
  },
  detailContent: {
    paddingVertical: RFValue(32),
    paddingHorizontal: RFValue(40),
    alignItems: "flex-start",
  },
  detailIcon: {
    width: RFValue(30),
    height: RFValue(32),
    resizeMode: "contain",
    marginBottom: RFValue(10),
  },
  detailText: {
    color: "white",
    fontSize: RFValue(16),
    fontFamily: "HeaderFontRegular",
    lineHeight: RFValue(22),
  },
});

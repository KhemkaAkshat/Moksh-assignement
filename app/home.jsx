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
    marginTop: 40,
    paddingHorizontal: 20,
    gap: 10,
  },
  title: {
    marginBottom: 10,
    fontFamily: "HeaderFontRegular",
  },
  greeting: {
    fontSize: 32,
    color: "white",
    fontFamily: "HeaderFontRegular",
  },
  subtitle: {
    fontSize: 34,
    color: "white",
    fontFamily: "HeaderFontRegular",
    marginTop: -8,
  },
  description: {
    color: "#847997",
    fontSize: 18,
    marginBottom: 20,
    fontFamily: "MyFontRegular",
    lineHeight: 24,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: "#3D2464",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#B378F9",
  },
  cardImage: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  cardTitle: {
    color: "white",
    fontSize: 17,
    fontFamily: "HeaderFontRegular",
    marginTop: 8,
    fontWeight: "600",
    textAlign: "center",
  },
  cardSubtitle: {
    color: "#9E96AB",
    fontSize: 14,
    fontFamily: "MyFontRegular",
    marginTop: 4,
    textAlign: "center",
  },
  detailSection: {
    width: "100%",
    marginBottom: 16,
    overflow: "hidden",
  },
  detailBg: {
    resizeMode: "cover",
  },
  detailContent: {
    paddingVertical: 40,
    paddingHorizontal: 50,
    alignItems: "flex-start",
  },
  detailIcon: {
    width: 32,
    height: 36,
    resizeMode: "contain",
    marginBottom: 12,
  },
  detailText: {
    color: "white",
    fontSize: 20,
    fontFamily: "HeaderFontRegular",
    lineHeight: 24,
  },
});

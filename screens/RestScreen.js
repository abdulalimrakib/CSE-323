// screens/RestScreen.js

"use client"

import { StyleSheet, Text, View, SafeAreaView, Image, Pressable, Animated } from "react-native"
import { useState, useEffect, useRef } from "react"
import { useNavigation } from "@react-navigation/native"

const RestScreen = () => {
  const navigation = useNavigation()
  const [timeLeft, setTimeLeft] = useState(3)
  const scaleAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (timeLeft <= 1) {
        navigation.goBack()
        return
      }
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft, navigation])

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-images.cure.fit/www-curefit-com/image/upload/fl_progressive,f_auto,q_auto:eco,w_500,ar_500:300,c_fit/dpr_2/image/carefit/bundle/CF01032_magazine_2.png",
        }}
        style={styles.image}
      />

      <View style={styles.contentContainer}>
        <Text style={styles.breakTitle}>TAKE A REST!</Text>

        <View style={styles.timerContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Text style={styles.timerText}>{timeLeft}</Text>
          </Animated.View>
        </View>

        <Text style={styles.motivationalText}>Get ready for the next exercise!</Text>

        {/* Optional: Quick restart button */}
        <Pressable
          onPress={() => {
            setTimeLeft(0)
            navigation.goBack()
          }}
          style={styles.skipRestButton}
        >
          <Text style={styles.skipRestButtonText}>Skip Rest</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

export default RestScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  image: {
    width: "100%",
    height: 300,
    backgroundColor: "#E8E8E8",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  breakTitle: {
    fontSize: 36,
    fontWeight: "900",
    color: "#1E1E1E",
    marginBottom: 30,
    textAlign: "center",
  },
  timerContainer: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#FF6B6B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    elevation: 5,
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  timerText: {
    fontSize: 80,
    fontWeight: "800",
    color: "white",
  },
  motivationalText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "500",
  },
  skipRestButton: {
    marginTop: 30,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FF6B6B",
    backgroundColor: "transparent",
  },
  skipRestButtonText: {
    color: "#FF6B6B",
    fontWeight: "600",
    fontSize: 14,
  },
})

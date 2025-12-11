// screens/FitScreen.js

"use client"

import { StyleSheet, Text, View, SafeAreaView, Image, Pressable, ScrollView } from "react-native"
import { useState, useContext } from "react"
import { useNavigation, useRoute } from "@react-navigation/native"
import { FitnessItems } from "../Context"
import { AntDesign } from "@expo/vector-icons"
import { saveExercise, estimateCalories } from "../utils"

const FitScreen = () => {
  const route = useRoute()
  const navigation = useNavigation()
  const [index, setIndex] = useState(0)
  const excersise = route.params.excersises
  const current = excersise[index]

  const { completed, setCompleted, minutes, setMinutes, calories, setCalories, setWorkout, workout } =
    useContext(FitnessItems)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa"}}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* back errow */}
        <View style={[styles.progressHeader, {marginTop: 20}]}>
          <Pressable onPress={() => navigation.goBack()}>
            <AntDesign name="arrowleft" size={24} color="#1E1E1E" />
          </Pressable>
          <Text style={styles.progressText}>
            {index + 1} of {excersise.length}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Progress bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${((index + 1) / excersise.length) * 100}%` }]} />
        </View>

        {/* exercise image */}
        <Image style={styles.exerciseImage} source={{ uri: current.image }} />

        <View style={styles.exerciseInfoCard}>
          <Text style={styles.exerciseName}>{current.name}</Text>
          <View style={styles.setsContainer}>
            <View style={styles.setsBadge}>
              <Text style={styles.setsText}>x{current.sets}</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionButtonsContainer}>
          {index + 1 >= excersise.length ? (
            <Pressable
              onPress={() => {
                navigation.navigate("Home")
              }}
              style={styles.doneButton}
            >
              <AntDesign name="checkcircle" size={20} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.doneButtonText}>DONE</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => {
                navigation.navigate("Rest")
                saveExercise(current, completed, setCompleted)
                setWorkout(workout + 1)
                setMinutes(minutes + 2.5)
                setCalories(calories + estimateCalories(current.name, current.sets))
                setTimeout(() => {
                  setIndex(index + 1)
                }, 2000)
              }}
              style={styles.doneButton}
            >
              <AntDesign name="checkcircle" size={20} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.doneButtonText}>DONE</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.navigationContainer}>
          <Pressable
            disabled={index === 0}
            onPress={() => {
              navigation.navigate("Rest")
              setTimeout(() => {
                setIndex(index - 1)
              }, 2000)
            }}
            style={[styles.navButton, styles.prevButton, index === 0 && styles.disabledButton]}
          >
            <Text style={[styles.navButtonText, index === 0 && styles.disabledButtonText]}>← PREV</Text>
          </Pressable>

          {index + 1 >= excersise.length ? (
            <Pressable
              onPress={() => {
                navigation.navigate("Home")
              }}
              style={[styles.navButton, styles.skipButton]}
            >
              <Text style={styles.navButtonText}>SKIP</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => {
                navigation.navigate("Rest")
                setTimeout(() => {
                  setIndex(index + 1)
                }, 2000)
              }}
              style={[styles.navButton, styles.nextButton]}
            >
              <Text style={styles.navButtonText}>NEXT →</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default FitScreen

const styles = StyleSheet.create({
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: "#E0E0E0",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#FF6B6B",
    transition: "width 0.3s ease",
  },
  exerciseImage: {
    width: "100%",
    height: 400,
    backgroundColor: "#E8E8E8",
  },
  exerciseInfoCard: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 14,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E1E1E",
    marginBottom: 12,
  },
  setsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  setsBadge: {
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  setsText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  actionButtonsContainer: {
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  doneButton: {
    backgroundColor: "#FF6B6B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  doneButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
  navigationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 30,
    gap: 12,
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  prevButton: {
    borderColor: "#ca534fff",
    backgroundColor: "#ca534fff",
    color: "#4CAF50",
  },
  nextButton: {
    borderColor: "#4CAF50",
    backgroundColor: "#4CAF50",
  },
  skipButton: {
    borderColor: "#FF9800",
    backgroundColor: "#FF9800",
  },
  navButtonText: {
    fontWeight: "600",
    fontSize: 14,
    color: "white",
  },
  disabledButton: {
    borderColor: "#CCCCCC",
    backgroundColor: "#F5F5F5",
    opacity: 0.6,
  },
  disabledButtonText: {
    color: "#999999",
  },
})

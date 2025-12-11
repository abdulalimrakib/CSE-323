// screens/WorkoutScreen.js

"use client"

import { StyleSheet, Text, View, Image, Pressable, ScrollView } from "react-native"
import { useContext } from "react"
import { useNavigation, useRoute } from "@react-navigation/native"
import { Ionicons, AntDesign } from "@expo/vector-icons"
import { FitnessItems } from "../Context"

const WorkOutScreen = () => {
  const route = useRoute()
  const navigation = useNavigation()
  const { completed, setCompleted } = useContext(FitnessItems)

  function isCompleted(id) {
    const today_date = new Date().toISOString().slice(0, 10)
    return completed.some((item) => item.id === id && item.date === today_date)
  }

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.imageContainer}>
          <Image style={styles.headerImage} source={{ uri: route.params.image }} />
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </Pressable>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.workoutTitle}>{route.params.name || "Workout"}</Text>
          <Text style={styles.exerciseCount}>{route.params.excersises.length} exercises</Text>
        </View>

        <View style={styles.exerciseList}>
          {route.params.excersises.map((item, index) => (
            <View key={index} style={[styles.exerciseCard, isCompleted(item.id) && styles.completedCard]}>
              <Image style={styles.exerciseImage} source={{ uri: item.image }} />

              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{item.name}</Text>
                <Text style={styles.exerciseSets}>
                  <Ionicons name="repeat" size={14} color="#FF6B6B" /> x{item.sets}
                </Text>
              </View>

              {isCompleted(item.id) ? (
                <View style={styles.completedBadge}>
                  <AntDesign name="checkcircle" size={24} color="#4CAF50" />
                </View>
              ) : null}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Pressable
          onPress={() => {
            navigation.navigate("Fit", {
              excersises: route.params.excersises,
            })
            setCompleted([])
          }}
          style={styles.startButton}
        >
          <AntDesign name="playcircleo" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.startButtonText}>START WORKOUT</Text>
        </Pressable>
      </View>
    </>
  )
}

export default WorkOutScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8f9fa",
    marginTop: 0,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 200,
  },
  headerImage: {
    width: "100%",
    height: 200,
    backgroundColor: "#E8E8E8",
  },
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  workoutTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E1E",
    marginBottom: 4,
  },
  exerciseCount: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  exerciseList: {
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  exerciseCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    marginVertical: 8,
    marginHorizontal: 4,
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  completedCard: {
    backgroundColor: "#F0FFF4",
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  exerciseImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#E8E8E8",
    marginRight: 12,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E1E1E",
    marginBottom: 6,
  },
  exerciseSets: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  completedBadge: {
    marginLeft: 8,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  startButton: {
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
  startButtonText: {
    textAlign: "center",
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
})

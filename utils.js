// utils.js

import AsyncStorage from "@react-native-async-storage/async-storage"

export const saveExercise = async (exercise, completed, setCompleted) => {
  const _date = new Date().toISOString()
  const date = _date.slice(0, 10)

  const newCompletedExercise = {
    id: exercise.id,
    name: exercise.name,
    sets: exercise.sets,
    category: exercise.category,
    date: date,
  }

  const updatedCompleted = [...completed, newCompletedExercise]
  setCompleted(updatedCompleted)

  await AsyncStorage.setItem("completedExercises", JSON.stringify(updatedCompleted))
}

export const estimateCalories = (exerciseName, sets) => {
  const baseCalories = {
    "JUMPING JACKS": 10,
    "INCLINE PUSH-UPS": 5,
    "INCLINED PUSH-UPS": 5,
    "WIDE ARM PUSH-UPS": 6,
    "COBRA STRETCH": 4,
    "CHEST STRETCH": 3,
    "MOUNTAIN CLIMBERS": 8,
    "HEEL TOUCH": 6,
    "PLANK": 4,
    "LEG RAISES": 7,
    "ARM RAISES": 5,
    "TRICEP DIPS": 6,
    "DIAMOND_PUSHUP": 7,
    "PUSH-UPS": 6,
    "DUMBELL CURL": 5,
    "INCH WORMS": 9,
    "TRICEP LIFT": 5,
    "DECLINE PUSH-UPS": 7,
    "HINDU PUSH-UPS": 8,
    "SHOULDER STRETCH": 2,
    "PUSH-UP & ROTATION": 7,
    BURPEES: 10,
  }

  const caloriesPerSet = baseCalories[exerciseName]
  if (!caloriesPerSet) {
    return 6.3 * sets
  }

  return sets * caloriesPerSet
}

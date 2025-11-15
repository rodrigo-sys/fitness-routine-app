import { View, TextInput, StyleSheet, Button } from "react-native";
import { Exercise, Routine } from "./types";
import { useState } from "react";

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

export function RoutineForm() {
function ExerciseForm({ onSubmit }: { onSubmit: (exercise: Exercise, ...args: any) => void | any }) {
  const [name, setName] = useState('');
  const [sets, setSets] = useState('');
  const [repetitions, setRepetitions] = useState('');
  const [duration, setDuration] = useState('');

  return (
    <View>

      <TextInput
        style={styles.input} placeholderTextColor='gray'
        placeholder='name*'
        value={name}
        onChangeText={setName}
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='sets (1)'
        value={sets}
        onChangeText={setSets}
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='repetitions (1)'
        value={repetitions}
        onChangeText={setRepetitions}
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='duration (let it empty if does not apply)'
        value={duration}
        onChangeText={setDuration}
      />

      <Button title='save' onPress={

        () => {

          onSubmit({
            name,
            sets: Number(sets),
            repetitions: Number(repetitions),
            duration: duration == '' ? undefined : Number(duration)
          })

        }

      } />

    </View>
  )
}

export function RoutineForm() {
  const [exercise, setExercise] = useState({} as Exercise);
  (globalThis as any).exercise = exercise;

  return (
    <View>
      <ExerciseForm onSubmit={(new_exercise: Exercise) => setExercise(new_exercise)} />
    </View>)
}

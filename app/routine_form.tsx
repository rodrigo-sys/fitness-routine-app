import { View, TextInput, StyleSheet, Button } from "react-native";
import { Exercise, Routine } from "./types";
import { useEffect, useState } from "react";

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

function ExerciseForm({ onSubmit, submit }: { onSubmit: (exercise: Exercise, ...args: any) => void | any, submit: boolean }) {
  const [name, setName] = useState('');
  const [sets, setSets] = useState('');
  const [repetitions, setRepetitions] = useState('');
  const [duration, setDuration] = useState('');


  const clearForm = () => {
    setName('')
    setSets('')
    setRepetitions('')
    setDuration('')
  }
  const createExercise = () => (
    /* creates exercise with the form values */
    {
      name,
      sets: sets ? Number(sets) : 1,
      repetitions: repetitions ? Number(repetitions) : 1,
      duration: duration ? Number(duration) : undefined
    })

  useEffect(() => {
    if (submit == true) {
      const exercise = createExercise()
      onSubmit(exercise);
      clearForm();
    }
  }, [submit])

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

    </View>
  )
}


export function RoutineForm() {
  const [exercises, setExercises] = useState([] as Exercise[]);


  const [submitExercise, setSubmitExercise] = useState(false);

  function onExerciseSubmit(new_exercise: Exercise) {
    // update exercises array
    setExercises((exs) => [...exs, new_exercise]);
    // reset submit state
    setSubmitExercise(false);
  }


  return (

    <View>

      <ExerciseForm onSubmit={onExerciseSubmit} submit={submitExercise} />
      <Button title='add another' onPress={() => setSubmitExercise(true)} />

    </View>)
}

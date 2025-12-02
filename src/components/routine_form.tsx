import { View, TextInput, StyleSheet, Button } from "react-native";
import { Exercise, Routine, RoutineDetails } from "./types";
import React, { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppButton from "./app_button";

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

function RoutineDetailsForm({ onSubmit, submit }: { onSubmit: (routineDetails: RoutineDetails, ...args: any) => void | any, submit: boolean }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const clearForm = () => {
    setName('')
    setDescription('')
  }
  const createRoutineDetails = () => ({
    name,
    description
  })

  useEffect(() => {
    if (submit == true) {
      const routineDetails = createRoutineDetails()
      onSubmit(routineDetails);
      clearForm();
    }
  }, [submit])

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholderTextColor='gray'
        placeholder='name*'
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholderTextColor='gray'
        placeholder='description (optional)'
        value={description}
        onChangeText={setDescription}
      />
    </View>
  )
}

export function RoutineForm() {
  const [exercises, setExercises] = useState([] as Exercise[]);
  (globalThis as any).exercises = exercises;

  const [routineDetails, setRoutineDetails] = useState({} as RoutineDetails);


  const [submitExercise, setSubmitExercise] = useState(false);
  const [submitRoutineDetails, setSubmitRoutineDetails] = useState(false);

  function onExerciseSubmit(new_exercise: Exercise) {
    // update exercises array
    setExercises((exs) => [...exs, new_exercise]);
    // reset submit state
    setSubmitExercise(false);
  }

  function onRoutineDetailsSubmit(routineDetails: RoutineDetails) {
  async function saveRoutine(routine: Routine) {
    try {
      const routines = await AsyncStorage.getItem('routines') || '[]';
      AsyncStorage.setItem('routines',
        JSON.stringify([...JSON.parse(routines), routine])
      );
    } catch (e) {
      console.log('Error saving routine', e)
    }
  }

  async function onRoutineDetailsSubmit(routineDetails: RoutineDetails) {
    // update routine details
    setRoutineDetails(routineDetails);
    // reset submit state
    setSubmitRoutineDetails(false);

    const routine: Routine = { ...routineDetails, exercises };
    saveRoutine(routine)
  }

  const [showRoutineDetailsForm, setShowRoutineDetailsForm] = useState(false)
  const [showExerciseForm, setShowExerciseForm] = useState(true)

  return (
    <View >

      {
        showExerciseForm &&
        <>
          <ExerciseForm onSubmit={onExerciseSubmit} submit={submitExercise} />
          <AppButton
            text="add another exercise"
            style={{ padding: 14, alignItems: 'center', justifyContent: 'center', borderRadius: 0, marginBottom: 12 }}
            textStyle={{ fontSize: 18, fontWeight: '600' }}
            onPress={() => setSubmitExercise(true)}
          />
          <AppButton
            text="finish"
            style={{ padding: 14, alignItems: 'center', justifyContent: 'center', borderRadius: 0 }}
            textStyle={{ fontSize: 18, fontWeight: '600' }}
            onPress={() => {
              setShowRoutineDetailsForm(true);
              setShowExerciseForm(false);
            }}
          />
        </>
      }

      {
        showRoutineDetailsForm &&
        <>
          <RoutineDetailsForm onSubmit={onRoutineDetailsSubmit} submit={submitRoutineDetails} />
          <View style={{ marginHorizontal: -16 }}>
            <AppButton
              text="save"
              style={{ padding: 14, alignItems: 'center', justifyContent: 'center', borderRadius: 0 }}
              textStyle={{ fontSize: 18, fontWeight: '600' }}
              onPress={() => setSubmitRoutineDetails(true)}
            />
          </View>
        </>
      }

    </View>

  )
}

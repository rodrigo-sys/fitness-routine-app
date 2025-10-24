import { View, Text, Button, StyleProp, TextStyle } from 'react-native';
import { Routine } from './types';
import { useEffect, useRef, useState } from 'react';

export function RoutineViewer(routine: Routine) {
  let exercise = routine.exercises[0];
  return (
    <View style={{
      backgroundColor: 'white',
    }}>
      <Text style={{
        color: '#111827',
        fontWeight: 'bold',
        fontSize: 24
      }}>{exercise.name}</Text>
      <Text
        style={{
          color: '#4B5563',
          fontSize: 18
        }}
      >Set n of {exercise.sets}</Text>
      <Text style={{
        color: '#2563EB',
        fontWeight: 'bold',
        fontSize: 40
      }}
      >{ exercise.duration }</Text>
    </View>)
}

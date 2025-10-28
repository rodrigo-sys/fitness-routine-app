import { View, Text, Button, StyleProp, TextStyle } from 'react-native';
import { Routine } from './types';
import { useEffect, useRef, useState } from 'react';

export function RoutineViewer(routine: Routine) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const exercise = routine.exercises[exerciseIndex];

  return (
    <View style={{
      alignItems: 'center',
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

      {exercise.duration != null ?
        <CountDown
          style={{
            color: '#2563EB',
            fontWeight: 'bold',
            fontSize: 40
          }}
          duration={exercise.duration ?? 0}
          onFinish={() => { setExerciseIndex(i => i + 1) }}
        /> :
        <Text
          style={{
            color: '#2563EB',
            fontWeight: 'bold',
            fontSize: 40
          }}
        >{exercise.repetitions}</Text>
      }


    </View>)
}

export function CountDown({ duration, style, onFinish }: { duration: number, style: StyleProp<TextStyle>, onFinish?: (...args: any) => void }) {
  const [remaining, setRemaining] = useState(duration);
  const interval = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(duration);
    start()
    return () => {
      clear();
    }
  }, [duration]);

  function start() {
    interval.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 0) {
          onFinish?.();
          clear();
          return 0
        }
        return r - 1;
      })
    }, 1000)
  }
  function clear() {
    interval.current !== null && clearInterval(interval.current);
    interval.current = null;
  }
  function resume() {
    if (interval.current === null) {
      start()
    }
  }
  function reset() {
    clear();
    setRemaining(duration)
    start();
  }

  return (
    <View>
      <View style={{ alignItems: 'center' }}>
        <Text style={style}>{remaining}</Text>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <Button title="pause" onPress={clear} />
        <Button title="resume" onPress={resume} />
        <Button title="reset" onPress={reset} />
      </View>
    </View >
  )
}

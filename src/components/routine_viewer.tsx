import { View, Text, Button, StyleProp, TextStyle, StyleSheet, Pressable, PressableProps } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { Routine } from '@/src/types';
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  routineViewerView: {
    backgroundColor: 'white',
    alignItems: 'center',
    marginTop: 150,
  },
  appButton: {
    backgroundColor: '#3B82F6',
    padding: 10,
    flexDirection: 'row'
  },
  appText: {
    marginLeft: 2,
    color: 'white',
    fontWeight: 500,
    fontSize: 17,
  }
})

type AppButtonProps = { text?: string, icon?: keyof typeof Ionicons.glyphMap } & PressableProps;
function AppButton({ text, icon, ...props }: AppButtonProps) {
  return (
    <Pressable style={styles.appButton} {...props}>
      {(icon && <Ionicons color='white' name={icon} size={20} />)}
      <Text style={styles.appText}>{text}</Text>
    </Pressable>
  )
}

export function RoutineViewer(routine: Routine) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const exercise = routine.exercises[exerciseIndex];
  const [countdownAutoStart, setCountdownAutoStart] = useState(false)

  const [progress, setProgress] = useState({
    sets: 0,
    repetitions: 0
  })

  function incrementRep() {
    if (exercise.repetitions == null) { return }

    if (progress.repetitions < exercise.repetitions - 1) {
      setProgress(p => ({ ...p, repetitions: p.repetitions + 1 }));
      setCountdownAutoStart(true)
    } else {
      if (progress.sets < exercise.sets - 1) {
        setProgress(p => ({ repetitions: 0, sets: p.sets + 1 }))
        setCountdownAutoStart(false)
      }
      else {
        setProgress({ sets: 0, repetitions: 0 });
        setExerciseIndex(i => i + 1)
      }
    }
  }

  function decrementRep() {
    if (exercise.repetitions == null) { return }

    if (progress.repetitions > 0) {
      setProgress(p => ({ ...p, repetitions: p.repetitions - 1 }));
    }
  }

  function incrementSet() {
    if (progress.sets < exercise.sets - 1) {
      setProgress(p => ({ repetitions: 0, sets: p.sets + 1 }))
      setCountdownAutoStart(false)
    } else {
      setProgress(p => ({ repetitions: 0, sets: 0 }))
      setCountdownAutoStart(false)
      setExerciseIndex(i => i + 1)
    }
  }

  return (
    <View style={styles.routineViewerView}>
      <Text style={{
        color: '#111827',
        fontWeight: 'bold',
        fontSize: 24,
        marginBottom: 6,
      }}>{exercise.name}</Text>
      <Text
        style={{
          color: '#4B5563',
          fontSize: 18
        }}
      >Set {progress.sets + 1} of {exercise.sets}</Text>

      <Text
        style={{
          color: '#4B5563',
          fontSize: 18
        }}
      >Reps {progress.repetitions + 1} of {exercise.repetitions}</Text>

      {exercise.duration != null ?

        <CountDown
          key={`${exerciseIndex}-${progress.sets}-${progress.repetitions}`}
          style={{
            color: '#2563EB',
            fontWeight: 'bold',
            fontSize: 40
          }}
          duration={exercise.duration ?? 0}
          onFinish={incrementRep}
          autoStart={countdownAutoStart}
        /> :

        <>
          <Text
            style={{
              color: '#2563EB',
              fontWeight: 'bold',
              fontSize: 40
            }}
          >{exercise.repetitions}</Text>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 3 }}>
            <AppButton icon="remove-outline" onPress={decrementRep} />
            <AppButton icon="add" onPress={incrementRep} />
          </View>
        </>

      }

      <Pressable
        style={{
          ...styles.appButton,
          width: '55%',
          justifyContent: 'center',
          borderRadius: 5
        }}
        onPress={incrementSet}>
        <Text style={{
          ...styles.appText,
          margin: 0,
          fontSize: 18,
          fontWeight: 500,
        }}>
          complete set
        </Text>
      </Pressable>

    </View>)
}

export function CountDown({ duration, style, onFinish, autoStart }:
  {
    duration: number,
    style: StyleProp<TextStyle>,
    onFinish?: (...args: any) => void,
    autoStart?: boolean
  }) {
  const [remaining, setRemaining] = useState(duration);
  const interval = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(duration);
    if (autoStart) start()
    return clear;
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
  }

  return (
    <View>
      <View style={{ alignItems: 'center' }}>
        <Text style={style}>{remaining}</Text>
      </View>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        <AppButton icon="pause" onPress={clear} />
        <AppButton icon="play" onPress={resume} />
        <AppButton icon="refresh" onPress={reset} />
      </View>
    </View >
  )
}

import { useEffect, useState } from "react";
import { Routine } from "@/src/types";
import { Pressable, Text, View } from 'react-native';
import { router } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { getRoutines } from "@/src/utils/utils";

function RoutineCard(routine: Routine) {
  return (
    <View style={{
      backgroundColor: 'rgb(34, 197, 94)',
      padding: 15,
      marginBottom: 10,
    }}>
      <Text style={{
        fontFamily: 'system-ui',
        fontSize: 20,
        fontWeight: 600,
        color: "rgb(17, 24, 39)",
      }}> {routine.name}</Text>
    </View>
  )
}

export default function Index() {
  const [routines, setRoutines] = useState([{}] as Routine[])

  useEffect(() => {
    (async () => { setRoutines(await getRoutines()) })();
  }, []);

  return (
    <View>

      {
        routines != null && routines.map((r, i) =>
          <Pressable key={i} onPress={() => router.navigate(`/routines/${i}`)}>
            <RoutineCard  {...r} />
          </Pressable>
        )
      }

      <Pressable
        style={({ pressed }) => ({
          backgroundColor: pressed ? '#2563EB' : '#3B82F6',
          paddingVertical: 10,
          paddingHorizontal: 15,
          marginTop: 20,
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'center',
        })}
        onPress={() => router.navigate(`/routines/new`)}
      >
        <Ionicons name="add" size={20} color="white" />
        <Text style={{
          color: 'white',
          fontSize: 20,
          fontWeight: 400,
          marginLeft: 5
        }}>Add New Routine</Text>
      </Pressable>
    </View>
  );
}

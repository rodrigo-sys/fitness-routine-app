import { useEffect, useState } from "react";
import { Routine } from "./types";
import { Pressable, Text, View } from 'react-native';
import { router } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { getRoutines } from "@/src/utils/utils";

export default function Index() {
  const [routines, setRoutines] = useState([{}] as Routine[])

  useEffect(() => {
    (async () => { setRoutines(await getRoutines()) })();
  }, []);

  return (
    <View>
      {routines.map((r, i) => <Pressable onPress={() => router.navigate(`/routines/${i}`)}>
        <Text>
          {r.name}
        </Text>
      </Pressable>)}
      <Button title='add new routine' onPress={() => router.navigate(`/routines/new`)} />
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

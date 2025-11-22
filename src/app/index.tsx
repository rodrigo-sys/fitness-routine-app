import { useEffect, useState } from "react";
import { Routine } from "./types";
import { Pressable, Text, View } from 'react-native';
import { router } from "expo-router";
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
    </View>
  );
}

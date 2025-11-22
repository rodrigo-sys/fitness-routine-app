import { Text, View } from "react-native";
import { RoutineViewer } from "./routine_viewer";
import { default_routine } from "./data";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#e5e7eb',
      }}
    >
      <RoutineViewer {...default_routine}/>
    </View>
  );
}

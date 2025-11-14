import { View, TextInput, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

export function RoutineForm() {
  return (
    <View>
      <TextInput
        style={styles.input} placeholderTextColor='gray'
        placeholder='name*'
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='sets (1)'
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='repetitions (1)'
      />
      <TextInput style={styles.input} placeholderTextColor='gray'
        placeholder='duration (let it empty if does not apply)'
      />
    </View>)
}

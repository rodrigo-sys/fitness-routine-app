import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, StyleProp, StyleSheet, Text, TextStyle, ViewStyle } from "react-native";

const styles = StyleSheet.create({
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

type AppButtonProps = {
  text?: string, icon?: keyof typeof Ionicons.glyphMap,
  style?: StyleProp<ViewStyle>,
  textStyle?: StyleProp<TextStyle>,
} & PressableProps;

function AppButton({ text, icon, style, textStyle, ...props }: AppButtonProps) {
  return (
    <Pressable style={[styles.appButton, style]} {...props}>
      {(icon && <Ionicons color='white' name={icon} size={20} />)}
      <Text style={[styles.appText, textStyle]}>{text}</Text>
    </Pressable>
  )
}

export default AppButton;

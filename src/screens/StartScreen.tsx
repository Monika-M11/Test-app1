import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Start"
>;

export default function StartScreen({
  navigation,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome
      </Text>
      <Ionicons
  name="rocket"
  size={90}
  color="#2563EB"
/>

      <Text style={styles.description}>
        This is a sample Test App.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Main")}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 16,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function SettingsScreen() {
  const settings = [
    "Account Settings",
    "Notification Settings",
    "Privacy Settings",
    "Security",
    "Language",
    "Help & Support",
    "About App",
  ];

  return (
    <ScrollView style={styles.container}>
      

      {settings.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.settingText}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
  },
  settingText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
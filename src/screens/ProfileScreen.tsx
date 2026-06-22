import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.role}>Frontend Developer</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <Text style={styles.item}>📧 john.doe@gmail.com</Text>
        <Text style={styles.item}>📱 +91 9876543210</Text>
        <Text style={styles.item}>📍 Chennai, Tamil Nadu</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>

        <Text style={styles.item}>• React Native</Text>
        <Text style={styles.item}>• Expo</Text>
        <Text style={styles.item}>• TypeScript</Text>
        <Text style={styles.item}>• Node.js</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  profileCard: {
    backgroundColor: "#2563EB",
    padding: 25,
    alignItems: "center",
  },
  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  role: {
    color: "#E5E7EB",
    marginTop: 5,
  },
  section: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  item: {
    marginVertical: 5,
    fontSize: 15,
  },
});
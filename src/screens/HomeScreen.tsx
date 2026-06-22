import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          Welcome Back 👋
        </Text>

        <Text style={styles.bannerText}>
          Sample Expo Application
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Tasks</Text>
        <Text>• Complete UI Design</Text>
        <Text>• Test Navigation</Text>
        <Text>• Integrate APIs</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent Activity</Text>
        <Text>Profile Updated</Text>
        <Text>Settings Changed</Text>
        <Text>New Contact Added</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 15,
  },
  banner: {
    backgroundColor: "#2563EB",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  bannerText: {
    color: "#E5E7EB",
    marginTop: 5,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
});
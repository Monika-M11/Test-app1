import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function ContactScreen() {
  const contacts = [
    { name: "Rahul", phone: "+91 9876543210" },
    { name: "Priya", phone: "+91 9123456789" },
    { name: "Kumar", phone: "+91 9988776655" },
    { name: "Anitha", phone: "+91 9090909090" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact List</Text>

      {contacts.map((contact, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{contact.name}</Text>
          <Text>{contact.phone}</Text>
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
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 5,
  },
});
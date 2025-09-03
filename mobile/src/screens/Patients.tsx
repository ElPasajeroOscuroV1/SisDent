import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";

export default function Patients() {
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://10.0.2.2/sisdent/backend/public/index.php?endpoint=patients") // Android Emulator
      .then((res) => res.json())
      .then((data) => setPatients(data));
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Pacientes</Text>
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.name} - {item.email}</Text>}
      />
    </View>
  );
}

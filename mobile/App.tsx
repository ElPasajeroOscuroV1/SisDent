import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "./src/screens/Home";
import Patients from "./src/screens/Patients";
import Appointments from "./src/screens/Appointments";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Inicio" component={Home} />
        <Tab.Screen name="Pacientes" component={Patients} />
        <Tab.Screen name="Citas" component={Appointments} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

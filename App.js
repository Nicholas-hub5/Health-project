import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView, Text } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import DailyCheckin from './screens/DailyCheckin';
import CalendarView from './screens/CalendarView';
import Dashboard from './screens/Dashboard';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="DailyCheckin" component={DailyCheckin} options={{ title: 'Daily Check-in' }} />
        <Stack.Screen name="Calendar" component={CalendarView} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MenuProvider } from './src/context/MenuContext';
import { RootStackParamList } from './src/types';
import { colors } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import CourseScreen from './src/screens/CourseScreen';
import AddItemScreen from './src/screens/AddItemScreen';
import ItemViewScreen from './src/screens/ItemViewScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <MenuProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.primaryDark,
              headerTitleStyle: { fontWeight: '700' },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen
              name="Course"
              component={CourseScreen}
              options={({ route }) => ({
                title: route.params.course === 'All' ? 'All Menu Items' : route.params.course,
              })}
            />
            <Stack.Screen name="AddItem" component={AddItemScreen} options={{ title: 'Add New Item' }} />
            <Stack.Screen name="ItemView" component={ItemViewScreen} options={{ title: 'Item' }} />
            <Stack.Screen name="Statistics" component={StatisticsScreen} options={{ title: 'Statistics' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </MenuProvider>
    </SafeAreaProvider>
  );
}

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { UserProvider } from './frontend/src/context/UserContext';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from './frontend/src/screens/LoginScreen';
import HomeScreen from './frontend/src/screens/HomeScreen';
import ProfileScreen from './frontend/src/screens/ProfileScreen';
import DataEntryScreen from './frontend/src/screens/DataEntryScreen';
import ListScreen from './frontend/src/screens/ListScreen';


const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Login'>

          <Stack.Screen name ="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="DataEntry" component={DataEntryScreen} />
          <Stack.Screen name="List" component={ListScreen} />

        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
    
  );
}

export default App;

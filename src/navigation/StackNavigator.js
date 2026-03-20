import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import Splash from '../screens/Splash';
import SC1 from '../screens/SC1';
import SC2 from '../screens/SC2';
import SC3 from '../screens/SC3';
import TabNavigator from './TabNavigator';
import login from '../screens/Login';
import Header from '../screens/Header';
import CategoryScreen from '../screens/category';
const Stack = createNativeStackNavigator();

function StackNavigator(props) {
  const handleMenuToggle = () => {
    props.navigation.toggleDrawer();
  };  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="SC1" component={SC1} />
      <Stack.Screen name="SC2" component={SC2} />
      <Stack.Screen name="Login" component={login} />
      <Stack.Screen name="Header" component={Header} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      {/* <Stack.Screen name="SC3" component={SC3} /> */}
      <Stack.Screen name="Home" component={TabNavigator} />

      {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
    </Stack.Navigator>
  );
}

export default StackNavigator;

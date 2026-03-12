import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import SC3 from '../screens/SC3';
import SC4 from '../screens/SC4';
import SC5 from '../screens/SC5';

import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';

import Icon from 'react-native-vector-icons/FontAwesome';

const Tab = createBottomTabNavigator();

function TabNavigator() {

function MyTabBar({ state, descriptors, navigation }) {

return (

<View style={styles.tabBar}>

{state.routes.map((route, index) => {

const isFocused = state.index === index;

const onPress = () => {
const event = navigation.emit({
type: 'tabPress',
target: route.key,
canPreventDefault: true,
});

if (!isFocused && !event.defaultPrevented) {
navigation.navigate(route.name);
}
};

let iconName;
let label;

switch (route.name) {

case 'Home':
iconName = 'home';
label = 'Home';
break;

case 'SC3':
iconName = 'th-large';
label = 'Categories';
break;

case 'SC4':
iconName = 'search';
label = 'Search';
break;

case 'SC5':
iconName = 'shopping-bag';
label = 'Bag';
break;

}

const color = isFocused ? '#000' : '#888';

return (

<TouchableOpacity
key={index}
onPress={onPress}
style={styles.tabButton}
>

<Icon name={iconName} size={24} color={color} />

<Text style={[styles.label, { color }]}>
{label}
</Text>

</TouchableOpacity>

);

})}

</View>

);

}

return (

<Tab.Navigator
tabBar={props => <MyTabBar {...props} />}
initialRouteName="Home"
>

<Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />

<Tab.Screen name="SC3" component={SC3} options={{ headerShown: false }} />

<Tab.Screen name="SC4" component={SC4} options={{ headerShown: false }} />

<Tab.Screen name="SC5" component={SC5} options={{ headerShown: false }} />

</Tab.Navigator>

);

}

export default TabNavigator;



const styles = StyleSheet.create({

tabBar:{
flexDirection:'row',
height:60,
backgroundColor:'#fff',
borderTopWidth:1,
borderTopColor:'#ddd'
},

tabButton:{
flex:1,
justifyContent:'center',
alignItems:'center'
},

label:{
fontSize:12,
marginTop:3
}

});
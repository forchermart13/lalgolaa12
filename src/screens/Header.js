import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {
widthPercentageToDP as wp,
heightPercentageToDP as hp
} from "react-native-responsive-screen";

const Header = () => {

return (

<View style={styles.header}>

<Text style={styles.brand}>
A CLOTHING STUDIO
</Text>

</View>

)

}

export default Header;


const styles = StyleSheet.create({

header:{
height:hp("8%"),
justifyContent:"center",
alignItems:"center",
backgroundColor:"#f4f4f4"
},

brand:{
fontSize:wp("4%"),
letterSpacing:3,
color:"#555"
}

})
import React from "react";
import {
View,
Text,
StyleSheet,
Image,
TouchableOpacity,
ScrollView
} from "react-native";

import Header from "./Header";

import {
widthPercentageToDP as wp,
heightPercentageToDP as hp
} from "react-native-responsive-screen";


const categories = [

{
id:1,
title:"NEW IN",
img:"https://placehold.co/600x400?text=New+In"
},

{
id:2,
title:"BESTSELLERS",
img:"https://placehold.co/600x400?text=Bestsellers"
},

{
id:3,
title:"JACKETS",
img:"https://placehold.co/600x400?text=Jackets"
},

{
id:4,
title:"SHIRTS",
img:"https://placehold.co/600x400?text=Shirts"
},

{
id:5,
title:"TEES",
img:"https://placehold.co/600x400?text=Tees"
},

{
id:6,
title:"HOODIES & SWEATS",
img:"https://placehold.co/600x400?text=Hoodies"
},

{
id:7,
title:"PANTS",
img:"https://placehold.co/600x400?text=Pants"
},

{
id:8,
title:"ACTIVEWEAR",
img:"https://placehold.co/600x400?text=Activewear"
}

]


const SC3 = () => {

return(

<View style={styles.container}>

<Header/>

<ScrollView showsVerticalScrollIndicator={false}>

<Text style={styles.title}>
CATEGORIES
</Text>


{/* TABS */}




{/* CATEGORY GRID */}

<View style={styles.grid}>

{categories.map((item)=>(

<TouchableOpacity key={item.id} style={styles.card}>

<Image
source={{uri:item.img}}
style={styles.image}
/>

<View style={styles.labelBox}>

<Text style={styles.label}>
{item.title}
</Text>

</View>

</TouchableOpacity>

))}

</View>

</ScrollView>

</View>

)

}

export default SC3


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f4f4f4"
},

title:{
fontSize:wp("6%"),
textAlign:"center",
marginTop:hp("2%"),
letterSpacing:3
},

tabs:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:hp("2%"),
borderBottomWidth:1,
borderColor:"#ddd",
paddingBottom:hp("1%")
},

tab:{
color:"#777"
},

activeTab:{
color:"#000",
borderBottomWidth:2,
borderColor:"#000",
paddingBottom:4
},

grid:{
flexDirection:"row",
flexWrap:"wrap",
justifyContent:"space-evenly",
marginTop:hp("2%")
},

card:{
width:wp("44%"),
backgroundColor:"#fff",
borderRadius:10,
marginBottom:hp("2%"),
overflow:"hidden"
},

image:{
width:"100%",
height:hp("15%")
},

labelBox:{
paddingVertical:hp("1%"),
alignItems:"center"
},

label:{
fontSize:wp("3.8%"),
letterSpacing:1
}

})
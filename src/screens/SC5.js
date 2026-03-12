import React, { useState } from "react";
import {
View,
Text,
StyleSheet,
Image,
TouchableOpacity,
ScrollView
} from "react-native";

import Icon from "react-native-vector-icons/Feather";
import Header from "./Header";

import {
widthPercentageToDP as wp,
heightPercentageToDP as hp
} from "react-native-responsive-screen";


const initialCart = [

{
id:1,
name:"Tech Bomber Jacket",
price:150,
image:"https://placehold.co/600x400?text=Bomber+Jacket",
qty:1
},

{
id:2,
name:"Heavyweight Hoodie",
price:120,
image:"https://placehold.co/600x400?text=Hoodie",
qty:1
}

]


const SC5 = () => {

const [cart,setCart] = useState(initialCart)


const increaseQty = (id) => {

setCart(prev =>
prev.map(item =>
item.id === id ? {...item, qty:item.qty + 1} : item
)
)

}


const decreaseQty = (id) => {

setCart(prev =>
prev.map(item =>
item.id === id && item.qty > 1
? {...item, qty:item.qty - 1}
: item
)
)

}


const removeItem = (id) => {

setCart(prev => prev.filter(item => item.id !== id))

}


const subtotal = cart.reduce((acc,item)=> acc + item.price * item.qty ,0)


return(

<View style={styles.container}>

<Header/>

<ScrollView showsVerticalScrollIndicator={false}>

<Text style={styles.title}>
YOUR BAG
</Text>


{cart.map(item => (

<View key={item.id} style={styles.card}>

<Image
source={{uri:item.image}}
style={styles.image}
/>


<View style={styles.details}>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.price}>
${item.price}
</Text>


<View style={styles.qtyRow}>

<TouchableOpacity
onPress={()=>decreaseQty(item.id)}
style={styles.qtyBtn}
>
<Text>-</Text>
</TouchableOpacity>

<Text style={styles.qty}>
{item.qty}
</Text>

<TouchableOpacity
onPress={()=>increaseQty(item.id)}
style={styles.qtyBtn}
>
<Text>+</Text>
</TouchableOpacity>

</View>

</View>


<TouchableOpacity
onPress={()=>removeItem(item.id)}
style={styles.remove}
>

<Icon name="trash-2" size={18}/>

</TouchableOpacity>

</View>

))}


{/* TOTAL */}

<View style={styles.summary}>

<View style={styles.row}>

<Text style={styles.summaryText}>
Subtotal
</Text>

<Text style={styles.summaryText}>
${subtotal}
</Text>

</View>

<View style={styles.row}>

<Text style={styles.summaryText}>
Shipping
</Text>

<Text style={styles.summaryText}>
Free
</Text>

</View>

<View style={styles.row}>

<Text style={styles.total}>
Total
</Text>

<Text style={styles.total}>
${subtotal}
</Text>

</View>


<TouchableOpacity style={styles.checkoutBtn}>

<Text style={styles.checkoutText}>
CHECKOUT
</Text>

</TouchableOpacity>

</View>

</ScrollView>

</View>

)

}

export default SC5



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

card:{
flexDirection:"row",
backgroundColor:"#fff",
marginHorizontal:wp("5%"),
marginTop:hp("2%"),
borderRadius:10,
padding:10,
alignItems:"center"
},

image:{
width:wp("20%"),
height:hp("10%"),
borderRadius:8
},

details:{
flex:1,
marginLeft:10
},

name:{
fontSize:wp("4%"),
marginBottom:5
},

price:{
color:"#555",
marginBottom:10
},

qtyRow:{
flexDirection:"row",
alignItems:"center"
},

qtyBtn:{
width:30,
height:30,
borderWidth:1,
borderColor:"#ccc",
alignItems:"center",
justifyContent:"center",
borderRadius:5
},

qty:{
marginHorizontal:10
},

remove:{
padding:10
},

summary:{
marginTop:hp("3%"),
backgroundColor:"#fff",
padding:20
},

row:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:10
},

summaryText:{
fontSize:16,
color:"#444"
},

total:{
fontSize:18,
fontWeight:"600"
},

checkoutBtn:{
marginTop:20,
backgroundColor:"#111",
paddingVertical:15,
alignItems:"center",
borderRadius:8
},

checkoutText:{
color:"#fff",
fontSize:16,
letterSpacing:2
}

})
import React from "react";
import {
View,
Text,
StyleSheet,
TextInput,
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


const popularProducts = [

{
id:1,
name:"Tech Bomber Jacket",
price:"$150.00",
img:"https://placehold.co/600x400?text=Bomber+Jacket"
},

{
id:2,
name:"Relaxed Flannel Shirt",
price:"$90.00",
img:"https://placehold.co/600x400?text=Flannel+Shirt"
},

{
id:3,
name:"Cargo Utility Pants",
price:"$160.00",
img:"https://placehold.co/600x400?text=Cargo+Pants"
},

{
id:4,
name:"Heavyweight Hoodie",
price:"$120.00",
img:"https://placehold.co/600x400?text=Hoodie"
}

]


const SC4 = () => {

return(

<View style={styles.container}>

<Header/>

<ScrollView showsVerticalScrollIndicator={false}>

{/* SEARCH BAR */}

<View style={styles.searchBox}>

<Icon name="search" size={20} color="#777"/>

<TextInput
placeholder="Search..."
placeholderTextColor="#888"
style={styles.searchInput}
/>

<Icon name="x" size={20} color="#777"/>

</View>


{/* RECENT SEARCHES */}

<Text style={styles.sectionTitle}>
RECENT SEARCHES
</Text>

<View style={styles.recentItem}>
<Text style={styles.recentText}>Black Bomber Jacket</Text>
<Icon name="x" size={18}/>
</View>

<View style={styles.recentItem}>
<Text style={styles.recentText}>Utility Pants</Text>
<Icon name="x" size={18}/>
</View>

<View style={styles.recentItem}>
<Text style={styles.recentText}>Oversized Hoodie</Text>
<Icon name="x" size={18}/>
</View>



{/* POPULAR */}

<Text style={styles.sectionTitle}>
POPULAR
</Text>


<View style={styles.grid}>

{popularProducts.map((item)=> (

<View key={item.id} style={styles.card}>

<Image
source={{uri:item.img}}
style={styles.productImage}
/>

<Icon
name="heart"
size={20}
style={styles.heart}
/>

<Text style={styles.productName}>
{item.name}
</Text>

<Text style={styles.price}>
{item.price}
</Text>

</View>

))}

</View>

</ScrollView>

</View>

)

}

export default SC4



const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f4f4f4"
},

searchBox:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#fff",
marginHorizontal:wp("5%"),
marginTop:hp("2%"),
borderRadius:10,
paddingHorizontal:10,
height:hp("6%"),
gap:10
},

searchInput:{
flex:1,
fontSize:16
},

sectionTitle:{
marginLeft:wp("5%"),
marginTop:hp("3%"),
marginBottom:hp("1%"),
fontSize:wp("3.8%"),
letterSpacing:2,
color:"#555"
},

recentItem:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginHorizontal:wp("5%"),
paddingVertical:hp("1.5%"),
borderBottomWidth:1,
borderColor:"#eee"
},

recentText:{
fontSize:wp("4%"),
color:"#333"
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
overflow:"hidden",
paddingBottom:10
},

productImage:{
width:"100%",
height:hp("15%")
},

heart:{
position:"absolute",
right:10,
top:10,
color:"#333"
},

productName:{
marginLeft:10,
marginTop:10,
fontSize:wp("3.8%")
},

price:{
marginLeft:10,
color:"#444"
}

})
import React from "react";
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

const HomeScreen = ({navigation}) => {

return(

<View style={styles.container}>

{/* HEADER FIXED */}
<Header/>

{/* SCROLLABLE CONTENT */}

<ScrollView showsVerticalScrollIndicator={false}>

{/* HERO SECTION */}

<View style={styles.hero}>

<Image
source={{uri:"https://placehold.co/600x500"}}
style={styles.heroImage}
/>

<View style={styles.heroTextContainer}>

<Text style={styles.drop}>
DROP 02
</Text>

<Text style={styles.heroTitle}>
URBAN{"\n"}STRUCTURE
</Text>

<TouchableOpacity style={styles.shopBtn}>
<Text style={styles.shopText}>
SHOP COLLECTION
</Text>
</TouchableOpacity>

</View>

</View>



{/* FEATURED */}

<Text style={styles.sectionTitle}>
FEATURED
</Text>


<View style={styles.productGrid}>

<View style={styles.productCard}>

<Image
source={{uri:"https://placehold.co/400"}}
style={styles.productImage}
/>

<Icon
name="heart"
size={20}
style={styles.heart}
/>

<Text style={styles.productName}>
Bomber Jacket
</Text>

<Text style={styles.price}>
₹4,299
</Text>

</View>


<View style={styles.productCard}>

<Image
source={{uri:"https://placehold.co/400"}}
style={styles.productImage}
/>

<Icon
name="heart"
size={20}
style={styles.heart}
/>

<Text style={styles.productName}>
Utility Jock
</Text>

<Text style={styles.price}>
₹2,799
</Text>

</View>

</View>


{/* PROMO */}

<View style={styles.promo}>

<View style={styles.promoText}>

<Text style={styles.newDrop}>
NEW DROP 01
</Text>

<Text style={styles.promoTitle}>
ENGINEERED FOR{"\n"}THE STREETS
</Text>

<Text style={styles.promoDesc}>
Functional styles for urban essentials
</Text>

<TouchableOpacity style={styles.shopBtn}>
<Text style={styles.shopText}>
SHOP NEW DROP
</Text>
</TouchableOpacity>

</View>


<Image
source={{uri:"https://placehold.co/400x500"}}
style={styles.promoImage}
/>

</View>

</ScrollView>

</View>

)

}

export default HomeScreen



const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#f4f4f4"
},

hero:{
height:hp("35%"),
justifyContent:"center"
},

heroImage:{
position:"absolute",
width:"100%",
height:"100%"
},

heroTextContainer:{
paddingLeft:wp("6%")
},

drop:{
color:"#666",
marginBottom:hp("1%")
},

heroTitle:{
fontSize:wp("8%"),
fontWeight:"600",
color:"#fff"
},

shopBtn:{
marginTop:hp("2%"),
backgroundColor:"#222",
paddingVertical:hp("1.2%"),
paddingHorizontal:wp("6%"),
borderRadius:6,
alignSelf:"flex-start"
},

shopText:{
color:"#fff",
letterSpacing:1
},

sectionTitle:{
marginLeft:wp("5%"),
marginTop:hp("2%"),
marginBottom:hp("1%"),
fontSize:wp("4%"),
color:"#555"
},

productGrid:{
flexDirection:"row",
justifyContent:"space-evenly"
},

productCard:{
width:wp("44%"),
backgroundColor:"#fff",
borderRadius:10,
paddingBottom:10,
overflow:"hidden"
},

productImage:{
width:"100%",
height:hp("20%")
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
},

promo:{
flexDirection:"row",
backgroundColor:"#fff",
marginTop:hp("3%"),
padding:wp("5%")
},

promoText:{
flex:1,
justifyContent:"center"
},

promoImage:{
width:wp("35%"),
height:hp("22%"),
borderRadius:10
},

newDrop:{
color:"#b8a56a",
marginBottom:hp("1%")
},

promoTitle:{
fontSize:wp("6%"),
fontWeight:"600"
},

promoDesc:{
marginVertical:hp("1%"),
color:"#555"
}

})
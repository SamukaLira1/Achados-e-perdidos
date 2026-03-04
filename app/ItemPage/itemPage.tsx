import {Link} from "expo-router";
import {Text, View, FlatList, StyleSheet, Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function itemPage(){
    return(
        <SafeAreaView style={style.container}>
        <View>
            <Text style={style.mainTitle}>Achados & Perdidos</Text>
            <Link href={"/"}>
            <Text style={style.subTitle}>SENAI-Ricardo Lenner . 12 itens ativos</Text>
            </Link>
            <Text style={style.things}>TODOS  |  PERDIDOS  |  ENCONTRADOS  |  RETIRADOS  </Text>
        </View>
            
        <View style={style.container}>
            <Text style={style.sectionTitle}>Esta semana:</Text>
             <FlatList data={Destaque}
             contentContainerStyle={style.movieList} 
             renderItem={(({item}) =>(
             <View style={style.movieItem}>
            <Text style={style.movieImage}>{item.image}</Text>
            <Text style={style.movieTitle}>{item.title}</Text>
             </View>
))}>

            </FlatList>
        </View>

         </SafeAreaView>
    );
}

const Destaque = [
  {
    id: 1,
    title: "Mochila preta adidas",
    image: "🎒"
  },
   {
    id: 2,
    title: "Chaveiro com chave",
    image: "🔑"
  },
  {
    id: 3,
    title: "fone de ouvido JBL",
    image: "🎧"
  }
]

const style = StyleSheet.create({
    container:{
       paddingTop: 9,
       paddingHorizontal: 12,
       backgroundColor:"rgba(233, 231, 231, 0.88)",
       flex: 1, 
    },
    mainTitle:{
        color: "#000000",
        fontSize: 24
    },
    subTitle:{
        padding: 1,
        color:"#aaa9a9"
    }, 
    things:{
        padding: 7,
        width: 380,
        color: "#494949",
        backgroundColor: "#ffffffd7",
        borderRadius: 7, 
    },




    movieImage: {
    backgroundColor:"#cac9c9", 
    paddingVertical: 14,
    paddingHorizontal: 10,
    fontSize: 30,
    width: 60,
    borderRadius: 23,
    right: 110
  },
  movieTitle:{
    color: "#140a0a",
    padding: 1,
    fontSize: 15  
},
  movieItem:{
    backgroundColor: "#ffffff",
    width: 400,
    height: 70,
    paddingHorizontal: 130,
    borderRadius: 11
  },
  sectionTitle: {
    color: "#200909",
    fontSize: 14,
    marginBottom: 5
  },
  movieList:{
    gap: 11,
    paddingVertical: 1
  },

})
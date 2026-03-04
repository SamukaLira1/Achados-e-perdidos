import { Link } from "expo-router";
import { Image, Text, View, } from "react-native";

export default function Index() {
  return (
     <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image source={{uri: " https://yt3.googleusercontent.com/gxVWn8oVcJgh6oLpMsAhUlTLF6623kV7qVDIhXPSreXKbn9WT-d10SBr9apKhrzanpCrGmRm-A=s900-c-k-c0x00ffffff-no-rj"}} 
      style={{width: 250, height: 300}}>
      </Image>

      <Text style={{fontStyle: "italic"}}>Achados e Perdidos no SENAI.</Text>
      

      <Link href={"/ItemPage/itemPage"}>
        <Text>Ir para a página do item</Text>
      </Link>
    </View>
  );
}

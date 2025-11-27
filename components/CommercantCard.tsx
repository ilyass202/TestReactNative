

import { images } from "@/constants";
import { LIKE, UNLIKE_COMMERCANT } from "@/lib/queries";
import { Commercant } from "@/types/type";
import { useMutation } from "@apollo/client/react";
import { useEffect } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CommercantCard = ({commercant , refetch}: {commercant: Commercant, refetch?: ()=> void}) => {
    console.log("commercatsid:" + commercant.id);
    const isLiked = Array.isArray(commercant.favoris) && commercant.favoris.length > 0;
    console.log("commercant favoris" + JSON.stringify(commercant.favoris));
    const [like] = useMutation(LIKE)
    const [unlike] = useMutation(UNLIKE_COMMERCANT)
    useEffect(()=>{
        console.log('CommercantCard - isLiked=', isLiked);
    })
    const switchLike = async() => {
        console.log("ID du commercant ", commercant.id, typeof commercant.id)
        console.log("commercant", commercant)
        if(!commercant?.id) {
            alert("Commercant ID is undefined");
            return;
        }
       try{
           if(isLiked){
            await unlike({variables: {commercant_id: Number(commercant.id)}})
           }
           else{
            await like({variables: {commercant_id: Number(commercant.id)}})
           }
           refetch?.();
       }
       catch(error){
         console.error("ERREUR MUTATION :", (error as Error).message);
        throw new Error("Error in switchLike: " + error);
       }
}
    return (
        <View className="bg-white m-4 p-4 rounded-lg flex-row items-center justify-between w-full">
            <View className="justify-between items-start gap-3 flex-row">
            <View className="w-16 h-16 rounded-full mr-5 overflow-hidden shadow-md">
                    <Image
                      className="w-full h-full object-contain" 
                      source={{ uri: commercant.url_image }} 
                      resizeMode="cover"
                    />
            </View>
            <Text className="text-lg font-bold text-center mt-4">{commercant.nom}</Text>
            </View>
            <TouchableOpacity className={`w-6 h-6`} onPress={switchLike}>
                <Image className={`w-full h-full mr-2`}
                resizeMode="cover" source ={isLiked ? images.fullHeart : images.heart}/>
            </TouchableOpacity>
        </View>
    )
}
export default CommercantCard;
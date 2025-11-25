

import { images } from "@/constants";
import { LIKE, UNLIKE_COMMERCANT } from "@/lib/queries";
import { Commercant } from "@/types/type";
import { useMutation } from "@apollo/client/react";
import { useEffect } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CommercantCard = ({commercant}: {commercant: Commercant}) => {
    console.log("commercatsid:" + commercant.id);
    const Liked = Array.isArray(commercant.favoris) && commercant.favoris.length > 0;
    console.log("commercant favoris" + JSON.stringify(commercant.favoris));
    const isLiked = Liked ? commercant.favoris[0].liked_at : null;
    const [like] = useMutation(LIKE)
    const [unlike] = useMutation(UNLIKE_COMMERCANT)
    useEffect(()=>{
        console.log('CommercantCard - isLiked=', isLiked);
    })
    const switchLike = async() => {
        if(Liked){
            await unlike({variables:{commercant_id: commercant.id}},
            )
        }
        else{
        await like({variables: {commercant_id: commercant.id}})
    }
}
    return (
        <View className="bg-white m-4 p-4 rounded-lg flex-row items-center justify-between w-full">
            <View className="justify-between items-start gap-3 flex-row">
            <View className="w-16 h-16 rounded-full mr-5 overflow-hidden">
                    <Image
                      className="w-full h-full object-contain" 
                      source={{ uri: commercant.url_image }} 
                      resizeMode="cover"
                    />
            </View>
            <Text className="text-lg font-bold text-center mt-4">{commercant.nom}</Text>
            </View>
            <TouchableOpacity className={`w-6 h-6`} onPress={switchLike}>
                <Image className={`w-full h-full mr-2 ${isLiked} ? "bg-red-600" : "bg-white"`} resizeMode="cover" source ={images.heart}/>
            </TouchableOpacity>
        </View>
    )
}
export default CommercantCard;
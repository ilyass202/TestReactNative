

import { LIKE, UNLIKE_COMMERCANT } from "@/app/queries/queries";
import { images } from "@/constants";
import { Commercant } from "@/types/type";
import { useMutation } from "@apollo/client/react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const CommercantCard = ({commercant}: {commercant: Commercant}) => {
    const Liked = commercant.favoris.length > 0 ; 
    const isLiked = Liked ? commercant.favoris[0].likedAt : null;
    const [like] = useMutation(LIKE)
    const [unlike] = useMutation(UNLIKE_COMMERCANT)
    const switchLike = async() => {
        if(Liked){
            await unlike({variables:{commercant_id: commercant.id}})
        }
        await like({variables: {commercantId: commercant.id}})
    }
    return (
        <View className="bg-white m-4 p-4 rounded-lg flex-row items-center shadow-md">
            <View className="justify-center items-start gap-3">
            <Image className="w-16 h-16 rounded-full mr-4" source={{uri: commercant.url_image}}/>
            <Text className="text-lg font-bold">{commercant.nom}</Text>
            </View>
            <TouchableOpacity className="bg-white flex-1" onPress={switchLike}>
                <Image className={`${Liked ? 'bg-red-600' : 'bg-white'}`} resizeMode="cover" source ={images.heart}/>
            </TouchableOpacity>
        </View>
    )
}
export default CommercantCard;
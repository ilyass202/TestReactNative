import SearchBar from "@/components/SearchBar";
import { images } from "@/constants";
import { View } from "react-native";

const Wishlist = () => (
	   <View className="bg-gray-100 flex-1">
        <View className="bg-gray mt-[23px] mr-7">
            <SearchBar 
                icon={images.Search} 
                inputStyle="bg-white" 
                iconStyle="mt-1" 
                className="mt-5 bg-gray-500 border border-black mr-5" 
                handlePress={null}
                placeholder='Rechercher un Commercant'/>
            </View>
            <View className="bg-gray mt-[23px]">
        </View>
        </View>
        );

export default Wishlist;

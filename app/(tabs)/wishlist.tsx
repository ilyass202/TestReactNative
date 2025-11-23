import Categories from "@/components/Categorie";
import SearchBar from "@/components/SearchBar";
import TabsViewHeader from "@/components/TabsViewHeader";
import { images } from "@/constants";
import { CategoryFilter, CommercantsData } from "@/types/type";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { FlatList, View } from "react-native";
import { Get_COMMERCANTS } from "../queries/queries";
import CommercantCard from "@/components/CommercantCard";

const Wishlist = () => { 
    const [selectedCategory, setSelectedCategory] = useState<number|null>(null);
    const {data, loading, error} = useQuery<CommercantsData>(Get_COMMERCANTS,{
        variables: {categoryId: selectedCategory}});
        const category : CategoryFilter = {
            categoryId: selectedCategory,
            selectCategory: setSelectedCategory
        }
    return (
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
            <View className="bg-gray mt-[23px] gap-4">
                <TabsViewHeader/>
                <Categories  category={category}/>
            </View>
            <FlatList 
            data={data?.Commercants}
            renderItem = {({item}) => (
                <CommercantCard commercant ={item}/>
            )}
            contentContainerStyle={{
                padding: 5,
                marginBottom: 10
            }}
            
            
            />
                
        </View>
        );
    }
export default Wishlist;

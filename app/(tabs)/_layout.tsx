import { images } from "@/constants"
import { Tabs } from "expo-router"
import { Image, ImageSourcePropType, View } from "react-native"

const Layout = ()=>{
    const TabBarIcon = ({icon}:{icon: ImageSourcePropType})=>(
           <View className="justify-center items-center w-12 h-12 ">
                <Image className="w-8 h-8" source={icon}/>
            </View>
    )
    return (
       <Tabs
       screenOptions={{
        tabBarActiveTintColor:"#eff0f2ff",
        headerShown: false,
        tabBarStyle:{
           backgroundColor: '#fff',
           borderTopWidth: 1,
           borderTopColor: '#e5e5e5',
        }
       }} 
       >
        <Tabs.Screen name="wishlist"
        options={{
            title: "Souhaits",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>
        
        <Tabs.Screen name="offers"
        options={{
            title: "offres",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>
        
        <Tabs.Screen name="purchases"
        options={{
            title: "Achats",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>
        
        <Tabs.Screen name="notifications"
        options={{
            title: "Notifications",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>
        
        <Tabs.Screen name="Profile"
        options={{
            title: "profile",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>
       </Tabs>
    )
}
export default Layout
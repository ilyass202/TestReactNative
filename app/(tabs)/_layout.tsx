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
        tabBarActiveTintColor: "#000000ff",
        headerShown: false,
        tabBarStyle: {
           backgroundColor: '#fff',
           borderTopWidth: 2,
        }
       }}
       initialRouteName="wishlist"
       >
        <Tabs.Screen name="wishlist"
        options={{
            title: "Souhaits",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.heart} />)
        }}/>

        <Tabs.Screen name="offers"
        options={{
            title: "Offres",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.bag} />)
        }}/>

        <Tabs.Screen name="purchases"
        options={{
            title: "Achats",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.star} />)
        }}/>

        <Tabs.Screen name="notifications"
        options={{
            title: "Notifications",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.notification} />)
        }}/>

        <Tabs.Screen name="Profile"
        options={{
            title: "Profile",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.profile} />)
        }}/>
       </Tabs>
    )
}
export default Layout
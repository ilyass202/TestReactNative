import SearchBar from '@/components/SearchBar'
import TabsView from '@/components/TabsViewHeader'
import { TopTabsProvider } from '@/components/TopTabsContext'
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
                 <View className="flex-1 bg-white">
                    <View className="px-4 pt-4 bg-white mr-7">
                                                <SearchBar
                            icon={images.Search}
                            inputStyle="bg-white"
                            iconStyle="mt-1"
                            className="bg-gray-500 border border-black"
                            handlePress={null}
                            placeholder="Rechercher un Commercant"
                        />
                                                <TopTabsProvider>
                                                    <TabsView />
                                                </TopTabsProvider>
                    </View>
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

        <Tabs.Screen name="notification"
        options={{
            title: "Notifications",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.notification} />)
        }}/>

        <Tabs.Screen name="profile"
        options={{
            title: "Profile",
            headerShown: false,
            tabBarIcon: ()=>(<TabBarIcon icon={images.profile} />)
        }}/>
       </Tabs>
           </View>
        )
    }
export default Layout
import { images } from "@/constants"
import { searchProps } from "@/types/type"
import { Image, Keyboard, KeyboardAvoidingView, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native"


const searchBar = ({title, icon, inputStyle, iconStyle, className,  ...props}: searchProps ) =>{
    return (
        <KeyboardAvoidingView>
            <TouchableOpacity onPress={()=>Keyboard.dismiss()}>
                <View className={`flex flex-row justify-center items-center rounded-full border focus-within:border-primary`}>
                    {icon  && (<Image className="w-6 h-6" source={images.Search} resizeMode="contain"/>)}
                    <TextInput className={`rounded-full flex-1 text-left text-lg p-4 text-sm ${inputStyle}`} {...props}/>
                </View>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    )
}
export default searchBar
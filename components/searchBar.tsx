import { images } from "@/constants"
import { searchProps } from "@/types/type"
import { Image, Keyboard, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, View } from "react-native"


const SearchBar = ({icon, inputStyle, iconStyle, className,  ...props}: searchProps ) =>{
    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <TouchableOpacity onPress={()=>Keyboard.dismiss()}>
                <View className={`flex-row shadow-lg bg-white items-center py-1  justify-center rounded-full border border-black focus-within:border-primary m-4 w-full`}>
                    {icon  && (<Image className="w-6 h-6 ml-4 self-center" source={images.Search}/>)}
                    <TextInput className={`rounded-full flex-1 text-left text-sm p-4 text-black  ${inputStyle}`} {...props}/>
                </View>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    )
}
export default SearchBar
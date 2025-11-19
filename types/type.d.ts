import { TextInputProps } from "react-native";


declare interface searchProps extends TextInputProps{
    title: string;
    icon:? string;
    inputStyle:? string;
    iconStyle:? string;
    className:? string;
    handlePress:? string;
}
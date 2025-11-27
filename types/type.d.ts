import { TextInputProps } from "react-native";


declare interface searchProps extends TextInputProps{
    icon:? string;
    inputStyle:? string;
    iconStyle:? string;
    className:? string;
    handlePress:? string;
}

declare interface Category{
    id: number | null;
    nom: string;
}
declare interface CategoriesData{
    Categories: Category[];
}
declare interface CategoryFilter {
    categoryId: number | null;
    selectCategory : (id : number | null) => void; 
}
declare interface CommercantsData{
    Commercants: Commercant[]

}
declare interface Commercant{
    id: number;
    nom: string;
    url_image: string;
    favoris: Array<{liked_at : string}>
}
import { gql } from "@apollo/client";

export const Categorie = gql`
  query{
  Categories{
   categories{
   id,
   nom
   }
  }
  }

`


export const Get_COMMERCANTS = gql`
 query GetCommercants($categoryId: Int){
      commercant(
      where: {categorie_id: {_eq: $categoryId}}
      ){
      id,
      nom,
      url_image,
      },
      user_favoris(where: {user_id: {_eq: "11111111-1111-1111-1111-111111111111"}}){
        commercant_id
      }
 }

`
export const LIKE = gql`
mutation likeCommercant($commercantId: Int!){
insertLike(
object: {commercant_id: $commercantId, user_id: "11111111-1111-1111-1111-111111111111"}
)
{
liked_At
}
}

`
export const UNLIKE_COMMERCANT = gql`
  mutation Unlike($commercant_id: Int!) {
    delete_User_Favori_Commercant(
      where: {
        commercant_id: { _eq: $commercant_id }
        user_id: { _eq: "11111111-1111-1111-1111-111111111111" }
      }
    ) {
      affected_rows
    }
  }
`;
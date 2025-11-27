import { gql } from "@apollo/client";

export const Categorie = gql`
  query Categories {
    Categories: categorie {
      id
      nom
    }
  }
`;

export const Get_COMMERCANTS = gql`
  query GetCommercants($where: commercant_bool_exp) {
    Commercants: commercant(where: $where) {
      id
      nom
      url_image
      favoris: user_favoris(where: { user_id: { _eq: "11111111-1111-1111-1111-111111111111" } }) {
        likedAt: liked_at
      }
    }
  }
`;

export const LIKE = gql`
  mutation likeCommercant($commercant_id: Int!) {
    insert_user_favoris_one(
      object: { commercant_id: $commercant_id, user_id: "11111111-1111-1111-1111-111111111111" }
      on_conflict: { constraint: user_favoris_pkey, update_columns: liked_at }
    ) {
      liked_at
    }
  }
`;

export const UNLIKE_COMMERCANT = gql`
  mutation Unlike($commercant_id: Int!) {
    delete_user_favoris(
      where: {
        commercant_id: { _eq: $commercant_id }
        user_id: { _eq: "11111111-1111-1111-1111-111111111111" }
      }
    ) {
      affected_rows
    }
  }
`;

import { ADD_FAVORITE, REMOVE_FAVORITE } from "./actions";

const initialState = {
  favorites: [],
};

function rootReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_FAVORITE:
      if (state.favorites.find((fav) => fav.id === action.payload.id)) {
        return state; 
      }
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };

    case REMOVE_FAVORITE:
      return {
        ...state,
        favorites: state.favorites.filter((fav) => fav.id !== action.payload),
      };

    default:
      return state;
  }
}

export default rootReducer;

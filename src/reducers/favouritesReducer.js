export const initialState = JSON.parse(localStorage.getItem("favourites")) || [];

const favouritesReducer = (state, action) => {

  switch (action.type) {

    case "TOGGLE":

      const exists = state.find(photo => photo.id === action.payload.id);

      if (exists) {
        return state.filter(photo => photo.id !== action.payload.id);
      } else {
        return [...state, action.payload];
      }

    default:
      return state;
  }
}

export default favouritesReducer;
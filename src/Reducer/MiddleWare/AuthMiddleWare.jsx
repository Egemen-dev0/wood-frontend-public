import { ADD_TO_CART } from "../../Actions/BasketActions";
import { fetchUserFromLocale } from "../../ApiRelated/user";

const authMiddleware = (store) => (next) => async (action) => {
  if (action.type === ADD_TO_CART) {
    const state = store.getState();

    if (!state.username) {
      try {
        
        await store.dispatch(fetchUserFromLocale());

        
        const updatedState = store.getState();

        if (updatedState.user.username) {
          return next(action);
        } else {
          console.error("User authentication failed");
          return; 
        }
      } catch (error) {
        console.error("Error during user authentication", error);
        return; 
      }
    }
  }

  
  return next(action);
};

export default authMiddleware;

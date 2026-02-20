import { UPDATE_ADDRESSES } from "../Actions/AddressesActions";
import {
  FETCH_USER_FAILURE,
  FETCH_USER_POST_TOKEN,
  FETCH_USER_START,
  FETCH_USER_SUCCESS,
  UPDATE_USER,
  CLEAR_USER
} from "../Actions/UserActions";

export const InitialUserState = {
  username: null,
  userId: null,
  email: null,
  roles: [],
  loading: false,
  error: null,
  addresses: [],
};

export function userReducer(state = InitialUserState, action) {
  switch (action.type) {
    case FETCH_USER_START:
      return { ...state, loading: true, error: null };
    
      case FETCH_USER_POST_TOKEN:
        return { ...state, loading: true, error: null };
    
    case FETCH_USER_SUCCESS:
      return {
        ...state,
        username: action.payload.name,
        userId: action.payload.id,
        email: action.payload.email,
        roles: action.payload.roles || [],
        addresses: Array.isArray(action.payload.adressDtos) ? action.payload.adressDtos : (action.payload.adressDtos ? [action.payload.adressDtos] : []),
        loading: false,
      };
    case FETCH_USER_FAILURE:
      return { ...state, loading: false, error: action.payload };
      case CLEAR_USER:
        return InitialUserState;
    case UPDATE_USER:
      return { ...state, user: { ...state.user, ...action.payload } };
    case UPDATE_ADDRESSES:
      return {
        ...state,
        addresses: Array.isArray(action.payload) ? action.payload : (action.payload ? [action.payload] : []),
      };
    default:
      return state;
  }
}

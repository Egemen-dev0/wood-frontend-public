import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  applyMiddleware,
  combineReducers,
  legacy_createStore as createStore,
} from "redux";
import { Provider } from "react-redux";
import { userReducer } from "./Reducer/UserReducer.jsx";
import logger from "redux-logger";
import { thunk } from "redux-thunk";
import authMiddleware from "./Reducer/MiddleWare/AuthMiddleWare.jsx";
import cartMiddleware, {
  retreiveCartMiddleware,
  updateQuantity2BackendMiddleWare,
} from "./Reducer/MiddleWare/CartMiddleWare.jsx";
import { orderReducer } from "./Reducer/OrderReducer.jsx";
import orderMiddleWare from "./Reducer/MiddleWare/OrderMiddleWare.jsx";
import threeDOrderMiddleWare from "./Reducer/MiddleWare/ThreeDOrderMiddleware.jsx";
import { basketReducer } from "./Reducer/BasketReducer.jsx";
import { paymentCardReducer } from "./Reducer/PaymentCardReducer.jsx";
import { paymentCardMiddleWare } from "./Reducer/MiddleWare/PaymentCardMiddleware.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ConsentProvider } from "./Util/Context/ConsentContext.jsx";
import { ThemeProvider } from "./Util/Context/ThemeContext.jsx";

const rootReducer = combineReducers({
  user: userReducer,
  basket: basketReducer,
  order: orderReducer,
  paymentCard: paymentCardReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(
    thunk,
    authMiddleware,
    retreiveCartMiddleware,
    cartMiddleware,
    updateQuantity2BackendMiddleWare,
    orderMiddleWare,
    threeDOrderMiddleWare,
    paymentCardMiddleWare
  )
);

const clientId = import.meta.env.VITE_CLIENT_ID;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
  <ConsentProvider>
    <GoogleOAuthProvider clientId={clientId}>
      <Provider store={store}>
        <App />
      </Provider>
    </GoogleOAuthProvider>
    </ConsentProvider>
    </ThemeProvider>
  </StrictMode>
);

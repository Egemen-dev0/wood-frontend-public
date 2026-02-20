import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import { APICALLS } from "./base";

export const addProdToCart = async (productId, quantity) => {
  const basketEndPoint = `${BASEENDPOINT}${PATH2}basket/add-product`;

  const body = {
    productId: productId,
    quantity: quantity,
  };

  const { headers } = await APICALLS.createHeaders4Basket(productId);

  const auth = localStorage.getItem("auth");
  if (auth) {
    headers.append("Authorization", `Bearer ${auth}`);
  }

  const requestOptions = await APICALLS.createReqOptions("POST", headers, body);

  const response = await APICALLS.makeRequest(basketEndPoint, requestOptions);

  return response;
};

export const retreiveBasket = async () => {

  const cartItemEndPoint = `${BASEENDPOINT}${PATH2}cartdetail/getir`;

  const auth = localStorage.getItem("auth");

  const headers  = await APICALLS.createHeadersPostToken(auth);

  const requestOptions = await APICALLS.createReqOptions("GET", headers);

  const response = await APICALLS.makeRequest(cartItemEndPoint, requestOptions);

  return response;
};

export const updateQuantity = async (productId, quantity) => {

  const quantityUpdateEndPoint = `${BASEENDPOINT}${PATH2}basket/updatethisprodpls`;

  const body = {
    productId: productId,
    quantity: quantity,
  };

  const { headers } = await APICALLS.createHeaders4Basket(productId);

  const auth = localStorage.getItem("auth");
  if (auth) {
    headers.append("Authorization", `Bearer ${auth}`);
  }

  const requestOptions = await APICALLS.createReqOptions("POST", headers, body);

  const response = await APICALLS.makeRequest(quantityUpdateEndPoint, requestOptions);

  return response;
};

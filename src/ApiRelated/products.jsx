import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import { APICALLS } from "./base"

const productEndpoint = `${BASEENDPOINT}${PATH2}product/all`
const createProductEndpoint = `${BASEENDPOINT}${PATH2}product/create`
const updateProductEndpoint = `${BASEENDPOINT}${PATH2}product/update`
const statusProductEndpoint = `${BASEENDPOINT}${PATH2}product/status`
const deleteProductEndpoint = `${BASEENDPOINT}${PATH2}product/delete`


export const productRequests = {

getAllProducts : async () =>{
const header = await APICALLS.createHeaders();
const requestOptions = await APICALLS.createReqOptions("GET", header);

const makeRequest = await APICALLS.makeRequest(productEndpoint, requestOptions);

let jsonResponse = JSON.parse(makeRequest)


return jsonResponse;
    },

getProductsByStatus: async (status) => {
    const token = localStorage.getItem("auth");
    const headers = APICALLS.createHeadersPostToken(token);
    const url = `${statusProductEndpoint}/${status}`;
    const requestOptions = APICALLS.createReqOptions("GET", headers);

    const response = await APICALLS.makeRequest(url, requestOptions);
    return JSON.parse(response);
},

createProduct: async (productData) => {
    const token = localStorage.getItem("auth");
    const headers = APICALLS.createHeadersPostToken(token);
    headers.append("Content-Type", "application/json");
    const requestOptions = APICALLS.createReqOptions("POST", headers, productData);

    const response = await APICALLS.makeRequest(createProductEndpoint, requestOptions);
    return JSON.parse(response);
},

updateProduct: async (productId, productData) => {
    const token = localStorage.getItem("auth");
    const headers = APICALLS.createHeadersPostToken(token);
    headers.append("Content-Type", "application/json");
    const url = `${updateProductEndpoint}/${productId}`;
    const requestOptions = APICALLS.createReqOptions("PUT", headers, productData);

    const response = await APICALLS.makeRequest(url, requestOptions);
    return JSON.parse(response);
},

deleteProductById: async (productId) => {
    const token = localStorage.getItem("auth");
    const headers = APICALLS.createHeadersPostToken(token);
    const url = `${deleteProductEndpoint}/${productId}`;
    const requestOptions = APICALLS.createReqOptions("DELETE", headers);

    const response = await APICALLS.makeRequest(url, requestOptions);
    return response;
}

}
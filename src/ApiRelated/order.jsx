import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import { APICALLS } from "./base";

export const initOrder = async (userId) => {
    const orderEndPoint = `${BASEENDPOINT}${PATH2}order/initorder/${userId}`;


    const auth = localStorage.getItem("auth");
    if (auth) {
        const header = APICALLS.createHeadersPostToken(auth);
        const reqOpts = APICALLS.createReqOptions("GET", header);
        const response = await APICALLS.makeRequest(orderEndPoint, reqOpts);

        return JSON.parse(response);

    } else
        console.log("No Auth");

};

export const init3DOrder = async (partialReq) => {
    const threeDOrderEndPoint = `${BASEENDPOINT}${PATH2}orders/initorder`;

    const auth = localStorage.getItem("auth");
    const header = APICALLS.createHeadersPostToken(auth);

    header.append("Content-Type", "application/json"); // Ensure header is set correctly


    const reqOpts = APICALLS.createReqOptions("POST", header, partialReq);

    try {
        const response = await fetch(threeDOrderEndPoint, reqOpts);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error during request:", error);
    }
}

export const getPreviousOrders = async () => {

    const prevOrdersEndPoint = `${BASEENDPOINT}${PATH2}order/myorders`;

    const auth = localStorage.getItem("auth");
    const header = APICALLS.createHeadersPostToken(auth);

    const reqOpts = APICALLS.createReqOptions("GET", header);

    try {
        const response = await fetch(prevOrdersEndPoint, reqOpts);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data
    } catch (error) {
        console.error("Error during request:", error);
    }
};



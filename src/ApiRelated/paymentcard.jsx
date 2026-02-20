import { BASEENDPOINT, PATH2 } from "../Util/constantURLs"
import { APICALLS } from "./base"

export const getPaymentCardInstallmentInfo = async (cardNumber, price) => {
    const binCheckEndPoint = `${BASEENDPOINT}${PATH2}payment/bin-check`

    const auth = localStorage.getItem("auth");
    const header = APICALLS.createHeadersPostToken(auth);
    header.append("Content-Type", "application/json");

    const body = {
        cardNumber: cardNumber,
        price: price
    };

    const reqOpts = APICALLS.createReqOptions("POST", header, body);

    const response = await APICALLS.makeRequest(
        binCheckEndPoint,
        reqOpts
    );
    
    return JSON.parse(response);
}
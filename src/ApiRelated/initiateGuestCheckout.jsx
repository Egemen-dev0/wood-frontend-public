import { APICALLS } from "./base/index";
import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";

export const initiateGuestCheckout = async (guestCheckoutData) => {
  try {
    const url = `${BASEENDPOINT}${PATH2}guest/checkout/initiate`;
    
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    
    const requestOptions = APICALLS.createReqOptions(
      "POST", 
      myHeaders, 
      guestCheckoutData
    );

    const response = await APICALLS.makeRequest(url, requestOptions);
    
    const result = JSON.parse(response);
    return result;
    
  } catch (error) {
    console.error("Guest checkout failed:", error);
    throw error;
  }
};
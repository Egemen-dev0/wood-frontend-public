import { APICALLS } from "./base";
import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import { updatedAddressesfn } from "../Actions/AddressesActions";

export const updateAddressOfSso = async (adressRegistry, dispatch) => {
  const addressEndPoint = `${BASEENDPOINT}${PATH2}adress/updateaddressofsso`;


  try {
    const token = localStorage.getItem("auth");

    const myHeaders = APICALLS.createHeadersPostToken(token)
    myHeaders.append("Content-Type", "application/json");

    const body = adressRegistry;

    const requestOptions = await APICALLS.createReqOptions(
      "POST",
      myHeaders,
      body
    );

    const response = await APICALLS.makeRequest(
      addressEndPoint,
      requestOptions
    );

    const jsonResponse = JSON.parse(response);

    await dispatch(updatedAddressesfn(jsonResponse));
  } catch (error) {
    console.log("Error: ", error);

}
};

export const updatePrimaryAddress = async (addressId, dispatch) => {

  const primaryAddressEndPoint = `${BASEENDPOINT}${PATH2}adress/set-primary/${addressId}`;

try {
  const token = localStorage.getItem("auth");

  const myHeaders = APICALLS.createHeadersPostToken(token)
  myHeaders.append("Content-Type", "application/json");

  const requestOptions = await APICALLS.createReqOptions(
    "PUT",
    myHeaders,
  );

  const response = await APICALLS.makeRequest(
    primaryAddressEndPoint,
    requestOptions
  );

  const jsonResponse = JSON.parse(response);



  await dispatch(updatedAddressesfn(jsonResponse));

} catch (error) {
 
  console.log("Error: ", error);
  
}

};

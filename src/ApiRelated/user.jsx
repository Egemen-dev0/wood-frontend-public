import { APICALLS } from "./base";
import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import {
  fetchUserStart,
  fetchUserSuccess,
  fetchUserFailure,
  fetchUserPostTokenProcess,
} from "./../Actions/UserActions";

const userEndpoint = `${BASEENDPOINT}${PATH2}user/login`;

export const getTolkeinFromBackEnd = (email, password) => {
  return async (dispatch) => {
    dispatch(fetchUserStart());

    try {
      const { headers, body } = APICALLS.createHeaders(email, password);

      const requestOptions = await APICALLS.createReqOptions(
        "POST",
        headers,
        body
      );

      const response = await APICALLS.makeRequest(userEndpoint, requestOptions);

      const jsonResponse = JSON.parse(response);

      localStorage.setItem("auth", jsonResponse.token);

      dispatch(fetchUserData(jsonResponse.token));
    } catch (error) {
      dispatch(fetchUserFailure(error.message));
    }
  };
};

export const fetchUserData = (tolkein) => {
  return async (dispatch) => {
    dispatch(fetchUserPostTokenProcess());

    const authEndPoint = `${BASEENDPOINT}${PATH2}user/getauthanticated`;
    try {
      const existingAuth = localStorage.getItem("auth");
      let headers;
      if (existingAuth) {
        headers = {
          Authorization: `Bearer ${existingAuth}`,
        };
      } else {
        headers = await APICALLS.createHeadersPostToken(tolkein);
      }
      const requestOptions = await APICALLS.createReqOptions("GET", headers);
      const response = await APICALLS.makeRequest(authEndPoint, requestOptions);
      const jsonResponse = JSON.parse(response);
      dispatch(fetchUserSuccess(jsonResponse));
    } catch (error) {
      dispatch(fetchUserFailure(error.message));
      localStorage.removeItem("auth");
    }
  };
};

export const fetchUserFromLocale = () => {
  return async (dispatch) => {
    dispatch(fetchUserStart());

    const authEndPoint = `${BASEENDPOINT}${PATH2}user/getauthanticated`;

    try {
      const token = localStorage.getItem("auth");
      if (!token) throw new Error("No authentication token found");
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const requestOptions = {
        method: "GET",
        headers,
      };
      const response = await APICALLS.makeRequest(authEndPoint, requestOptions);
      const jsonResponse = JSON.parse(response);
      dispatch(fetchUserSuccess(jsonResponse));
    } catch (error) {
      dispatch(fetchUserFailure(error.message));
      localStorage.removeItem("auth");
    }
  };
};

export const sendSSOTokenGetLoginToken = async (responsefromGoogle, dispatch) => {
  const ssoSuccessEndPoint = `${BASEENDPOINT}${PATH2}oauth2/success`;

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const body = responsefromGoogle.credential;

  const requestOptions = await APICALLS.createReqOptions("POST", myHeaders, body);

  const responsefromBackEnd = await APICALLS.makeRequest(
    ssoSuccessEndPoint,
    requestOptions
  );

  let jsonResponse = JSON.parse(responsefromBackEnd);

  localStorage.setItem("auth", jsonResponse.token);


  try {
    await dispatch(fetchUserData(jsonResponse.token));
  } catch (error) {
    console.log(error)
  }

}
export const getUserDetails = async () => {

  const userDetailEndPoint = `${BASEENDPOINT}${PATH2}user/get-details`;

  try {
    const token = localStorage.getItem("auth");
    if (!token) throw new Error("No authentication token found");
    let headers = APICALLS.createHeadersPostToken(token);

    const requestOptions = {
      method: "GET",
      headers,
    };

    const response = await APICALLS.makeRequest(userDetailEndPoint, requestOptions);

    const jsonResponse = JSON.parse(response);
    return jsonResponse;
  } catch (error) {
    console.log(error);
  }


};


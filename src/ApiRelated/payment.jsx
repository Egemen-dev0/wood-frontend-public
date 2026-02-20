import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";
import { APICALLS } from "./base";

export const get3DHtmlContent = async () => {
  const receiveInit3DResponseEndPoint = `${BASEENDPOINT}${PATH2}threedstart/3dstart`;

  const auth = localStorage.getItem("auth");

  const header = APICALLS.createHeadersPostToken(auth);

  const reqOpts = APICALLS.createReqOptions("GET", header);

  const response = await APICALLS.makeRequest(
    receiveInit3DResponseEndPoint,
    reqOpts
  );

  return JSON.parse(response);
};

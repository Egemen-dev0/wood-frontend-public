import { APICALLS } from "./base";
import { BASEENDPOINT, PATH2 } from "../Util/constantURLs";


export const registerUser = async (userRegistry) =>{

const registryEndPoint = `${BASEENDPOINT}${PATH2}user/register`;


const { headers } = await APICALLS.createHeaders();


const requestOptions = await APICALLS.createReqOptions("POST", headers, userRegistry)

const response = await APICALLS.makeRequest(registryEndPoint, requestOptions);

return response;
}
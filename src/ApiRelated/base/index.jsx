export const APICALLS = {
  makeRequest: async (url, requestOptions) => {
    try {
      const response = await fetch(url, requestOptions);
      const text = await response.text();

      if (!response.ok) {
        let errorMessage = text;
        try {
          const jsonError = JSON.parse(text);
          errorMessage = jsonError.message || jsonError.error || text;
        } catch (e) {
        }
        throw new Error(`Error ${response.status}: ${errorMessage}`);
      }

      return text;
    } catch (error) {
      console.error("Response error: ", error);
      throw error; 
    }
  },

  createHeaders: (email, password) => {
    const headers = new Headers();
    headers.append("Content-Type", "application/json");
    const body = { email, password };
    return { headers, body };
  },
  

  createHeadersPostToken: (token) => {
    const myHeaders = new Headers();
    if (token) {
      myHeaders.append("Authorization", `Bearer ${token}`);
      return myHeaders;
    } else return myHeaders;
  },

  createHeaders4Basket: (basketId, productId) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      basketId: basketId,
      productId: productId,
    });

    return { headers: myHeaders, body: raw };
  },
  //BUNU SOR 1
  createReqOptions: (method, headers, body) => {
    const requestOptions = {
      method: method,
      mode: "cors",
      headers: headers,
      redirect: "follow",
    };

    if (body) {
      requestOptions.body = JSON.stringify(body);
    }

    return requestOptions;
  },
};

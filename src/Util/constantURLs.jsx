const getApiBaseUrl = () => {
  if (import.meta.env.PROD) {
    return import.meta.env.VITE_API_BASE_URL_PROD;
  } else {
    return import.meta.env.VITE_API_BASE_URL_DEV;
  }
};

export const BASEENDPOINT = getApiBaseUrl();
export const PATH2 = import.meta.env.VITE_API_PATH_PREFIX;

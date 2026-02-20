export const FETCH_USER_START = "FETCH_USER_START"
export const FETCH_USER_SUCCESS = "FETCH_USER_SUCCESS"
export const FETCH_USER_FAILURE = "FETCH_USER_FAILURE"
export const UPDATE_USER = "UPDATE_USER"
export const CLEAR_USER = "CLEAR_USER"
export const FETCH_USER_POST_TOKEN = "FETCH_USER_POST_TOKEN"

export const fetchUserStart = () => {
    return { type: FETCH_USER_START };
};

export const fetchUserPostTokenProcess = () => {
    return { type: FETCH_USER_POST_TOKEN };
};

export const fetchUserSuccess = (userData) => {
    return { 
        type: FETCH_USER_SUCCESS, 
        payload: userData
    };
};

export const fetchUserFailure = (error) => {
    return { 
        type: FETCH_USER_FAILURE, 
        payload: error 
    };
};

export const updateUser = (userData) => {
    return { 
        type: UPDATE_USER, 
        payload: userData 
    };
};

export const clearUser = () => {
    return { type: CLEAR_USER };
};

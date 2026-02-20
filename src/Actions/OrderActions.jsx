export const INIT_ORDER_SUCCESS = "INIT_ORDER_SUCCESS";
export const INIT_ORDER = "INIT_ORDER";
export const GET_PREV_ORDERS = "GET_PREV_ORDERS";
export const INIT_3D_ORDER = "INIT_3D_ORDER";
export const THREED_ORDER_SUCCESS = "THREED_ORDER_SUCCESS"
export const THIS_ORDER_COMPLETED = "THIS_ORDER_COMPLETED"


export const initOrderAction = (userId) => {
  return {
    type: INIT_ORDER,
    payload: userId,
  };
};

export const init3DOrderAction = (partialReq) => {
  return {
    type: INIT_3D_ORDER,
    payload: partialReq
  };
};


export const threeDOrderSuccess = (threeDOrder) => {
    return {
        type: THREED_ORDER_SUCCESS,
        payload: threeDOrder
    }
}

export const orderSuccess = (orderData) => {
  return {
    type: INIT_ORDER_SUCCESS,
    payload: orderData,
  };
};

export const getPrevOrders = (prevOrders) => {
  return {
    type: GET_PREV_ORDERS,
    payload: prevOrders,
  };
}

export const setOrderDetails = (orderDetails) => {
  return {
    type: THIS_ORDER_COMPLETED,
    payload: orderDetails
  }
}


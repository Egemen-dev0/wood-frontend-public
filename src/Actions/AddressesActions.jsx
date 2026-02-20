export const UPDATE_ADDRESSES = "UPDATE_ADDRESSES"


export const updatedAddressesfn = (updatedAddresses) => {
    return { 
        type: UPDATE_ADDRESSES, 
        payload: updatedAddresses 
    };
};
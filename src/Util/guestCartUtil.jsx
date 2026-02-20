
const GUEST_CART_KEY = 'guestCart';

export const getGuestCart = () => {
  try {
    const cart = localStorage.getItem(GUEST_CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Error reading guest cart from localStorage:', error);
    return [];
  }
};

export const addToGuestCart = (product, quantity = 1) => {
  try {
    let cart = getGuestCart();
    const existingItemIndex = cart.findIndex(item => item.productId === product.id);
    
    if (existingItemIndex > -1) {
      // Update quantity if item already exists
      cart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      const cartItem = {
        productId: product.id,
        productname: product.productname,
        priceAtPurchase: product.price,
        quantity: quantity,
        img: product.img || product.imageUrl || '',
      };
      cart.push(cartItem);
    }
    
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('guestCartUpdated', { detail: cart }));
    
    return cart;
  } catch (error) {
    console.error('Error adding to guest cart:', error);
    return [];
  }
};

export const updateGuestCartQuantity = (productId, newQuantity) => {
  try {
    let cart = getGuestCart();
    
    if (newQuantity <= 0) {
      // Remove item if quantity is 0 or less
      cart = cart.filter(item => item.productId !== productId);
    } else {
      // Update quantity
      const itemIndex = cart.findIndex(item => item.productId === productId);
      if (itemIndex > -1) {
        cart[itemIndex].quantity = newQuantity;
      }
    }
    
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('guestCartUpdated', { detail: cart }));
    
    return cart;
  } catch (error) {
    console.error('Error updating guest cart:', error);
    return [];
  }
};

export const removeFromGuestCart = (productId) => {
  try {
    let cart = getGuestCart();
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('guestCartUpdated', { detail: cart }));
    
    return cart;
  } catch (error) {
    console.error('Error removing from guest cart:', error);
    return [];
  }
};

export const clearGuestCart = () => {
  try {
    localStorage.removeItem(GUEST_CART_KEY);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('guestCartUpdated', { detail: [] }));
  } catch (error) {
    console.error('Error clearing guest cart:', error);
  }
};

export const getGuestCartTotal = () => {
  const cart = getGuestCart();
  return cart.reduce((total, item) => total + (item.priceAtPurchase * item.quantity), 0);
};

export const getGuestCartItemCount = () => {
  const cart = getGuestCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
};
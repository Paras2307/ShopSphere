// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount || 0);
};

// Format date
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Extract API error message
export const getErrorMessage = (error) => {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred. Please try again.';
};

// Calculate total cart price
export const calculateCartTotals = (cartItems) => {
  const itemsPrice = cartItems.reduce((acc, item) => acc + (item.price || 0) * (item.quantity || 1), 0);
  const shippingPrice = itemsPrice > 100 || itemsPrice === 0 ? 0 : 10;
  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  return {
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  };
};

// Extract displayable image URL from product (supports Cloudinary {url} or string)
export const getProductImage = (product) => {
  if (!product) return 'https://via.placeholder.com/400';
  const first = product.images?.[0];
  if (first) {
    return typeof first === 'string' ? first : first.url || 'https://via.placeholder.com/400';
  }
  return product.image || 'https://via.placeholder.com/400';
};

// Extract all image URLs from product
export const getProductImages = (product) => {
  if (!product) return ['https://via.placeholder.com/600'];
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images.map((img) => (typeof img === 'string' ? img : img.url)).filter(Boolean);
  }
  return [product.image || 'https://via.placeholder.com/600'];
};

// Extract category name whether populated object or string
export const getCategoryName = (category) => {
  if (!category) return 'General';
  return typeof category === 'object' ? category.name || 'General' : category;
};

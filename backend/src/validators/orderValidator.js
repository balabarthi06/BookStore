export const validateOrder = (data) => {
  const errors = {};

  if (!data.customer_name || typeof data.customer_name !== 'string' || !data.customer_name.trim()) {
    errors.customer_name = 'Customer name is required.';
  }

  if (!data.phone || typeof data.phone !== 'string' || !data.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(data.phone.replace(/[\s-]/g, ''))) {
    errors.phone = 'Phone number must be valid 10 digits.';
  }

  if (!data.address || typeof data.address !== 'string' || !data.address.trim()) {
    errors.address = 'Shipping address is required.';
  }

  if (!data.city || typeof data.city !== 'string' || !data.city.trim()) {
    errors.city = 'City is required.';
  }

  if (!data.pincode || typeof data.pincode !== 'string' || !data.pincode.trim()) {
    errors.pincode = 'Pincode is required.';
  } else if (!/^\d{6}$/.test(data.pincode.trim())) {
    errors.pincode = 'Pincode must be exactly 6 digits.';
  }

  if (!data.payment_method || typeof data.payment_method !== 'string' || !data.payment_method.trim()) {
    errors.payment_method = 'Payment method is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

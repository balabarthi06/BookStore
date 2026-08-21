/**
 * Formats monetary amounts into Indian Rupee (₹ / INR) format.
 * Examples:
 *   formatCurrency(599) => "₹599.00"
 *   formatCurrency(1198) => "₹1,198.00"
 *   formatCurrency(125000) => "₹1,25,000.00"
 */
export const formatCurrency = (amount) => {
  const numericAmount = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
};

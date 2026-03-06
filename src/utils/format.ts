export const formatCurrency = (value: number | string): string => {
  if (!value) return "0đ";
  const numericValue = typeof value === "string" ? parseInt(value, 10) : value;
  // Format as xxx,xxxđ
  return new Intl.NumberFormat("vi-VN").format(numericValue) + "đ";
};

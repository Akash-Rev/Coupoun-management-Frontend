import api from "./axiosInstance";

export const getCouponDetails = async (coupon_code) => {
  const res = await api.get(`/coupon/${coupon_code}`);
  return res.data;
};

export const redeemCoupon = async (coupon_code) => {
  const res = await api.post(`/coupon/${coupon_code}/redeem`);
  return res.data;
};


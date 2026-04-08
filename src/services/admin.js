import api from "./axiosInstance";

export const createCoupon = async (data) => {
  const res = await api.post("/admin/coupon/", data);
  return res.data;
};

export const deleteCoupon = async (coupon_code) => {
  const res = await api.delete(`/admin/coupon/${coupon_code}`);
  return res.data;
};

export const listCoupons = async () => {
  const res = await api.get("/admin/coupon/");
  return res.data;
};

export const listRedeemedData = async () => {
  const res = await api.get("/admin/coupon/redeemed/all");
  return res.data;
};

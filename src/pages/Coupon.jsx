import { useState } from "react";
import { getCouponDetails, redeemCoupon } from "../services/user";

const Coupon = () => {
  const [couponCode, setCouponCode] = useState("");
  const [couponDetails, setCouponDetails] = useState(null);
  const [error, setError] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [redeemLoading, setRedeemLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setCouponDetails(null);
    setSuccessMessage("");
    if (!couponCode.trim()) return setError("Please enter a coupon code.");
    
    setVerifyLoading(true);
    try {
      const res = await getCouponDetails(couponCode.trim());
      setCouponDetails(res);
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid or inactive coupon code.");
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleRedeem = async () => {
    setError("");
    setRedeemLoading(true);
    try {
      const res = await redeemCoupon(couponCode.trim());
      setSuccessMessage(res.message);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to redeem coupon.");
    } finally {
      setRedeemLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center p-4 min-h-[50vh]">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Redeem Coupon</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your code to verify your discount before applying</p>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value);
              setCouponDetails(null);
              setSuccessMessage("");
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono tracking-wider"
          />
          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
              {error}
            </p>
          )}
          
          
          {!couponDetails && !successMessage && (
            <button
              type="submit"
              disabled={verifyLoading}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50"
            >
              {verifyLoading ? "Verifying..." : "Verify Code"}
            </button>
          )}
        </form>

        {couponDetails && !successMessage && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6 space-y-4 shadow-inner">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-blue-800 font-bold text-lg mb-1">{couponDetails.discount}% OFF</p>
                <p className="text-sm text-blue-600/80">{couponDetails.description || "A special discount for you!"}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
                {couponDetails.platform}
              </span>
            </div>
            
            <div className="text-sm text-gray-700 bg-white/60 p-3 rounded-lg border border-blue-100/50 space-y-2">
              {couponDetails.min_purchase && (
                <p className="flex justify-between"><span className="text-gray-500 font-medium">Min. Purchase:</span> <span>${couponDetails.min_purchase}</span></p>
              )}
              {couponDetails.valid_from && (
                <p className="flex justify-between"><span className="text-gray-500 font-medium">Valid From:</span> <span>{new Date(couponDetails.valid_from).toLocaleDateString()}</span></p>
              )}
              <p className="flex justify-between"><span className="text-gray-500 font-medium">Expires:</span> <span>{new Date(couponDetails.expires_at).toLocaleDateString()}</span></p>
              {couponDetails.category?.length > 0 && (
                <p className="flex justify-between"><span className="text-gray-500 font-medium">Categories:</span> <span>{couponDetails.category.join(", ")}</span></p>
              )}
            </div>

            <button
              onClick={handleRedeem}
              disabled={redeemLoading}
              className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-lg transition shadow-md shadow-green-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {redeemLoading ? "Applying..." : "Apply Coupon Now"}
            </button>
          </div>
        )}

        {successMessage && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6 text-center shadow-inner">
            <div className="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-green-800 font-bold text-lg mb-1">Success!</p>
            <p className="text-sm text-green-600">{successMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Coupon;

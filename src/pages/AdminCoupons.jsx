import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listCoupons, createCoupon, deleteCoupon, listRedeemedData } from "../services/admin";
import CouponForm from "../components/CouponForm";
import CouponList from "../components/CouponList";

const empty = {
  coupon_code: "", discount: "", description: "", platform: "", 
  category: "", min_purchase: "", usage_limit: "", valid_from: "", expires_at: "", is_active: true,
};

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [redeemed, setRedeemed] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  
  const fetchData = async () => {
    try {
      const [couponsRes, redeemedRes] = await Promise.all([
        listCoupons(),
        listRedeemedData()
      ]);
      setCoupons(Array.isArray(couponsRes) ? couponsRes : []); 
      setRedeemed(Array.isArray(redeemedRes) ? redeemedRes : []);
    } catch {
      setError("Failed to load dashboard data.");
    }
  };

  useEffect(() => { 
    fetchData(); 
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        discount: parseInt(form.discount, 10),
        min_purchase: form.min_purchase ? parseInt(form.min_purchase, 10) : null,
        usage_limit: form.usage_limit ? parseInt(form.usage_limit, 10) : null,
        valid_from: form.valid_from ? form.valid_from : null,
        category: form.category.split(",").map((c) => c.trim()).filter(Boolean)
      };
      
      await createCoupon(payload);
      setSuccess("Coupon created securely!");
      setForm(empty);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this coupon?")) return;
    try {
      await deleteCoupon(id);
      setSuccess("Coupon deleted successfully.");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Delete failed.");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-8">
          <div className="flex justify-between items-center bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            <Link to="/claim" className="text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 font-semibold py-2 px-4 rounded-lg transition">
              View Claim Page
            </Link>
          </div>

          <CouponForm
            form={form}
            loading={loading}
            error={error}
            success={success}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
          <CouponList
            coupons={coupons}
            onDelete={handleDelete}
          />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Redemption Log</h2>
            <div className="max-h-[70vh] overflow-y-auto pr-2">
              {redeemed.length === 0 ? (
                <p className="text-sm text-gray-500">No redemptions yet.</p>
              ) : (
                <div className="space-y-3">
                  {redeemed.map((r, i) => (
                    <div key={i} className="border-l-4 border-green-500 bg-gray-50 p-3 rounded-r-lg">
                      <p className="text-sm font-semibold text-gray-800 truncate" title={r.email}>{r.email}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(r.redeemed_at).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminCoupons;

const CouponList = ({ coupons, onDelete }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">All Coupons</h2>
    {coupons.length === 0 ? (
      <p className="text-sm text-gray-500">No coupons found.</p>
    ) : (
      <div className="space-y-3">
        {coupons.map((c, i) => (
          <div key={i} className="flex items-center justify-between border border-gray-100 rounded-xl px-4 py-3 hover:bg-gray-50">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-gray-800">{c.discount}% off — {c.platform}</p>
              <p className="text-xs text-gray-500">
                {c.valid_from ? `Valid: ${new Date(c.valid_from).toLocaleDateString()} - ` : 'Expires: '}
                {new Date(c.expires_at).toLocaleDateString()}
              </p>
              {c.category?.length > 0 && (
                <p className="text-xs text-gray-400">{c.category.join(", ")}</p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-500"}`}>
                {c.is_active ? "Active" : "Inactive"}
              </span>
              <button 
                onClick={() => onDelete(c._id)} 
                className="text-xs text-red-500 hover:underline px-2 py-1 bg-red-50 rounded font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default CouponList;

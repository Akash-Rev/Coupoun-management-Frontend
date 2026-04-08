const field =
  "mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
const today = new Date().toISOString().split("T")[0];

const CouponForm = ({ form, loading, error, success, onChange, onSubmit }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">Create Coupon</h2>

    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Coupon Code</label>
        <input
          name="coupon_code"
          value={form.coupon_code}
          onChange={onChange}
          required
          placeholder="SAVE20"
          className={field}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Discount %</label>
        <input
          name="discount"
          type="number"
          value={form.discount}
          onChange={onChange}
          required
          placeholder="20"
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <input
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="New Year Special Discount"
          className={field}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Platform</label>
        <input
          name="platform"
          value={form.platform}
          onChange={onChange}
          placeholder="web, mobile"
          required
          className={field}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">
          Categories (comma separated)
        </label>
        <input
          name="category"
          value={form.category}
          onChange={onChange}
          placeholder="electronics, fashion"
          required
          className={field}
        />
      </div>

      {/* Fix 1: Block letters on Min Purchase */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Min Purchase ($)
        </label>
        <input
          name="min_purchase"
          type="number"
          value={form.min_purchase}
          onChange={onChange}
          onKeyDown={(e) => {
            if (
              !/[0-9.]/.test(e.key) &&
              ![
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ].includes(e.key)
            ) {
              e.preventDefault();
            }
          }}
          placeholder="50"
          min="0"
          className={field}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Usage Limit</label>
        <input
          name="usage_limit"
          type="number"
          value={form.usage_limit}
          onChange={onChange}
          placeholder="100 (Leave empty for unlimited)"
          className={field}
        />
      </div>

      {/* Fix 2: Valid From — cannot pick past dates */}
      <div>
        <label className="text-sm font-medium text-gray-700">Valid From</label>
        <input
          name="valid_from"
          type="date"
          value={form.valid_from}
          onChange={onChange}
          min={today}
          className={field}
        />
      </div>

      {/* Fix 3: Expires At — cannot pick past dates, and must be >= Valid From */}
      <div>
        <label className="text-sm font-medium text-gray-700">Expires At</label>
        <input
          name="expires_at"
          type="date"
          value={form.expires_at}
          onChange={onChange}
          required
          min={form.valid_from || today}
          className={field}
        />
      </div>

      <div className="flex items-center gap-2 mt-2">
        <input
          name="is_active"
          type="checkbox"
          checked={form.is_active}
          onChange={onChange}
          className="w-4 h-4 accent-blue-600"
        />
        <label className="text-sm font-medium text-gray-700">Active</label>
      </div>

      {error && (
        <p className="sm:col-span-2 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}
      {success && (
        <p className="sm:col-span-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
          {success}
        </p>
      )}

      <div className="sm:col-span-2 flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Create Coupon"}
        </button>
      </div>
    </form>
  </div>
);

export default CouponForm;

import { useState, useEffect } from "react";
import { FaSave, FaCheckCircle } from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";

function Settings() {
  const { http } = AuthUser();
  const [settingId, setSettingId] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    gymName: "FitZone Gym",
    address: "123 MG Road, Kolhapur, Maharashtra",
    phone: "9876543210",
    email: "contact@fitzonegym.com",
    currency: "INR (₹)",
    taxRate: "18",
  });

  useEffect(() => {
    http.get("/setting/list")
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const gymSetting = res.data.find(s => s.setting_key === "gym_profile");
          if (gymSetting && gymSetting.setting_value) {
            setSettingId(gymSetting._id);
            try {
              const parsed = typeof gymSetting.setting_value === "string" ? JSON.parse(gymSetting.setting_value) : gymSetting.setting_value;
              setFormData((prev) => ({ ...prev, ...parsed }));
            } catch {
              // fallback
            }
          }
        }
      })
      .catch((err) => {
        console.log("Error loading settings:", err);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(false);

    const payload = {
      setting_key: "gym_profile",
      setting_value: JSON.stringify(formData),
      setting_group: "general",
      data_type: "json",
      description: "General Gym Profile & Tax Configurations",
      is_editable: true,
    };

    if (settingId) {
      http.put(`/setting/update/${settingId}`, payload)
        .then(() => {
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 3000);
        })
        .catch((err) => {
          console.error("Error saving settings:", err);
          alert("Failed to update settings.");
        });
    } else {
      http.post("/setting/store", payload)
        .then((res) => {
          if (res.data && res.data._id) {
            setSettingId(res.data._id);
          }
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 3000);
        })
        .catch((err) => {
          console.error("Error creating settings:", err);
          alert("Failed to save settings.");
        });
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Gym Settings</h3>
          <p className="text-sm text-gray-500 mt-0.5">Manage your gym's brand, contact, and billing preferences</p>
        </div>
        {savedSuccess && (
          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-lg text-sm font-medium border border-green-200 animate-fadeIn">
            <FaCheckCircle /> Settings saved successfully!
          </div>
        )}
      </div>

      {/* ---- Settings Form ---- */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-6"
      >
        {/* Gym Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Gym / Center Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="gymName"
            value={formData.gymName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Full Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none transition-all duration-200"
          />
        </div>

        {/* Phone + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Contact Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Support Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>
        </div>

        {/* Currency & Tax */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Billing Currency
            </label>
            <input
              type="text"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Default GST / Tax Rate (%)
            </label>
            <input
              type="number"
              name="taxRate"
              value={formData.taxRate}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-3 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
          >
            <FaSave /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
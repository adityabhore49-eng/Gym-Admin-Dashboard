import React, { useState } from "react";
import AuthUser from "../Auth/AuthUser";

const AddMembershipPlanmodel = ({ showModal, setShowModal, mplan, setmplan, setIsRefresh, isRefersh }) => {
  if (!showModal) return null;

  const { http } = AuthUser();
  const id = mplan?._id;

  const addmodel = () => {
    if (id) {
      http
        .put(`/membership/update/${id}`, { ...mplan })
        .then((res) => {
          console.log(res.data);
          setShowModal(false);
          setIsRefresh(isRefersh + 1);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      http
        .post("/membership/store", mplan)
        .then((res) => {
          console.log(res.data);
          setShowModal(false);
          setIsRefresh(isRefersh + 1);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Glassmorphism Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={() => setShowModal(false)}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-5xl rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Decorative Gradient Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-3xl" />

        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm z-20 px-6 py-5 border-b border-gray-200 rounded-t-3xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {id ? "Edit Membership Plan" : "Add Membership Plan"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {id ? "Update your gym membership plan details" : "Create and manage your gym membership plan"}
              </p>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-all duration-200 group"
            >
              <svg className="w-6 h-6 text-gray-500 group-hover:text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-8">
          {/* SECTION 1: Plan Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Plan Information
            </h3>
            <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Plan Name */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Plan Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={mplan.plan_name || ""}
                    onChange={(e) => setmplan({ ...mplan, plan_name: e.target.value })}
                    placeholder="Enter plan name"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Plan Code */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Plan Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={mplan.plan_code || ""}
                    onChange={(e) => setmplan({ ...mplan, plan_code: e.target.value })}
                    placeholder="Enter plan code"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="3"
                    value={mplan.description || ""}
                    onChange={(e) => setmplan({ ...mplan, description: e.target.value })}
                    placeholder="Enter plan description"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Pricing & Duration */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
              Pricing & Duration
            </h3>
            <div className="bg-purple-50/50 rounded-2xl p-6 border border-purple-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Duration Months */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Duration (Months)
                  </label>
                  <input
                    type="number"
                    value={mplan.duration_months || ""}
                    onChange={(e) => setmplan({ ...mplan, duration_months: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Duration Days */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Duration (Days)
                  </label>
                  <input
                    type="number"
                    value={mplan.duration_days || ""}
                    onChange={(e) => setmplan({ ...mplan, duration_days: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Price */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={mplan.price || ""}
                    onChange={(e) => setmplan({ ...mplan, price: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Discount Price */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Discount Price
                  </label>
                  <input
                    type="number"
                    value={mplan.discount_price || ""}
                    onChange={(e) => setmplan({ ...mplan, discount_price: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Joining Fee */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Joining Fee
                  </label>
                  <input
                    type="number"
                    value={mplan.joining_fee || ""}
                    onChange={(e) => setmplan({ ...mplan, joining_fee: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Trial Days */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Trial Days
                  </label>
                  <input
                    type="number"
                    value={mplan.trial_days || ""}
                    onChange={(e) => setmplan({ ...mplan, trial_days: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Guest Passes */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Guest Passes
                  </label>
                  <input
                    type="number"
                    value={mplan.guest_passes || ""}
                    onChange={(e) => setmplan({ ...mplan, guest_passes: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>

                {/* Max Classes */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Max Classes / Month
                  </label>
                  <input
                    type="number"
                    value={mplan.max_classes_per_month || ""}
                    onChange={(e) => setmplan({ ...mplan, max_classes_per_month: e.target.value })}
                    placeholder="0"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Membership Features */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-green-500 rounded-full"></span>
              Membership Features
            </h3>
            <div className="bg-green-50/50 rounded-2xl p-6 border border-green-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Gym Access */}
                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-gray-200 hover:border-green-300 transition-all duration-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mplan.features?.gym_access || false}
                    onChange={(e) =>
                      setmplan({
                        ...mplan,
                        features: {
                          ...mplan.features,
                          gym_access: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Gym Access</span>
                </label>

                {/* Personal Training */}
                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-gray-200 hover:border-green-300 transition-all duration-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mplan.features?.personal_training || false}
                    onChange={(e) =>
                      setmplan({
                        ...mplan,
                        features: {
                          ...mplan.features,
                          personal_training: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Personal Training</span>
                </label>

                {/* Diet Plan */}
                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-gray-200 hover:border-green-300 transition-all duration-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mplan.features?.diet_plan || false}
                    onChange={(e) =>
                      setmplan({
                        ...mplan,
                        features: {
                          ...mplan.features,
                          diet_plan: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Diet Plan</span>
                </label>

                {/* Steam Bath */}
                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-gray-200 hover:border-green-300 transition-all duration-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mplan.features?.steam_bath || false}
                    onChange={(e) =>
                      setmplan({
                        ...mplan,
                        features: {
                          ...mplan.features,
                          steam_bath: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-green-600 rounded border-gray-300 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Steam Bath</span>
                </label>
              </div>
            </div>
          </div>

          {/* SECTION 4: Plan Settings */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
              Plan Settings
            </h3>
            <div className="bg-amber-50/50 rounded-2xl p-6 border border-amber-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Membership Active */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Membership Active
                  </label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                    value={mplan.is_active === true ? "true" : mplan.is_active === false ? "false" : ""}
                    onChange={(e) => setmplan({ ...mplan, is_active: e.target.value === "true" })}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>

                {/* Popular Plan */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Popular Plan
                  </label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                    value={mplan.is_popular === true ? "true" : mplan.is_popular === false ? "false" : ""}
                    onChange={(e) => setmplan({ ...mplan, is_popular: e.target.value === "true" })}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>

                {/* Personal Trainer */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Personal Trainer
                  </label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                    value={mplan.includes_personal_trainers === true ? "true" : mplan.includes_personal_trainers === false ? "false" : ""}
                    onChange={(e) => setmplan({ ...mplan, includes_personal_trainers: e.target.value === "true" })}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>

                {/* Locker Access */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Locker Access
                  </label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                    value={mplan.locker_access === true ? "true" : mplan.locker_access === false ? "false" : ""}
                    onChange={(e) => setmplan({ ...mplan, locker_access: e.target.value === "true" })}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>

                {/* Parking Access */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Parking Access
                  </label>
                  <select
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                    value={mplan.parking_access === true ? "true" : mplan.parking_access === false ? "false" : ""}
                    onChange={(e) => setmplan({ ...mplan, parking_access: e.target.value === "true" })}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-sm px-6 py-4 border-t border-gray-200 rounded-b-3xl flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="px-8 py-2.5 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-all duration-200 border-2 border-gray-200 hover:border-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={addmodel}
            className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <span>{id ? "Update Plan" : "Save Plan"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMembershipPlanmodel;
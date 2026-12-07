import React from "react";
import { FaCheckCircle, FaTimesCircle, FaDumbbell, FaCalendarAlt, FaTag, FaUser, FaClock, FaParking, FaLock, FaStar } from "react-icons/fa";
import { MdClose } from "react-icons/md";

const ViewplanModel = ({ view, setview, viewplan }) => {
  if (!view || !viewplan) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-scale-in flex flex-col">

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <FaDumbbell className="text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Membership Plan Details</h2>
              <p className="text-indigo-100 text-xs">Complete plan information</p>
            </div>
          </div>
          <button
            onClick={() => setview(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 hover:rotate-90"
          >
            <MdClose className="text-xl" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">

          {/* Plan Title Card */}
          <div className="bg-gradient-to-br from-gray-50 to-indigo-50/50 rounded-xl p-4 mb-6 border border-indigo-100">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-gray-800">{viewplan.plan_name}</h3>
                  {viewplan.is_popular && (
                    <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                      <FaStar className="text-white text-[10px]" />
                      POPULAR
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-xs flex items-center gap-2">
                  <FaTag className="text-indigo-500 text-xs" />
                  Code: {viewplan.plan_code}
                </p>
              </div>
              <div className="flex gap-2">
                {viewplan.is_active ? (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-green-200">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    Active
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-red-200">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    Inactive
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          {viewplan.description && (
            <div className="mb-6">
              <p className="text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
                {viewplan.description}
              </p>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">

            <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="bg-indigo-100 p-1.5 rounded-lg">
                  <FaCalendarAlt className="text-indigo-600 text-sm" />
                </div>
                <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Duration</span>
              </div>
              <p className="text-lg font-bold text-gray-800">{viewplan.duration_months} Months</p>
              <p className="text-xs text-gray-500">{viewplan.duration_days} Days</p>
            </div>

            <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="bg-green-100 p-1.5 rounded-lg">
                  <FaTag className="text-green-600 text-sm" />
                </div>
                <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Pricing</span>
              </div>
              <p className="text-xl font-bold text-gray-800">₹{viewplan.price}</p>
              <p className="text-xs text-gray-500">Discount: ₹{viewplan.discount_price}</p>
            </div>

            <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="bg-purple-100 p-1.5 rounded-lg">
                  <FaUser className="text-purple-600 text-sm" />
                </div>
                <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Additional</span>
              </div>
              <p className="text-sm text-gray-700">Joining: <span className="font-semibold">₹{viewplan.joining_fee}</span></p>
              <p className="text-sm text-gray-700">Trial: <span className="font-semibold">{viewplan.trial_days} days</span></p>
              <p className="text-sm text-gray-700">Guest: <span className="font-semibold">{viewplan.guest_passes}</span></p>
            </div>

          </div>

          {/* Features & Access */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Features */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-indigo-600 rounded-full"></span>
                Membership Features
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200">
                  {viewplan.features?.gym_access ? (
                    <FaCheckCircle className="text-emerald-500 text-sm" />
                  ) : (
                    <FaTimesCircle className="text-red-400 text-sm" />
                  )}
                  <span className="text-xs font-medium text-gray-700">Gym Access</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200">
                  {viewplan.features?.personal_training ? (
                    <FaCheckCircle className="text-emerald-500 text-sm" />
                  ) : (
                    <FaTimesCircle className="text-red-400 text-sm" />
                  )}
                  <span className="text-xs font-medium text-gray-700">Personal Training</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200">
                  {viewplan.features?.diet_plan ? (
                    <FaCheckCircle className="text-emerald-500 text-sm" />
                  ) : (
                    <FaTimesCircle className="text-red-400 text-sm" />
                  )}
                  <span className="text-xs font-medium text-gray-700">Diet Plan</span>
                </div>
                <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200">
                  {viewplan.features?.steam_bath ? (
                    <FaCheckCircle className="text-emerald-500 text-sm" />
                  ) : (
                    <FaTimesCircle className="text-red-400 text-sm" />
                  )}
                  <span className="text-xs font-medium text-gray-700">Steam Bath</span>
                </div>
              </div>
            </div>

            {/* Access */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-indigo-600 rounded-full"></span>
                Access & Amenities
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200">
                  <span className="text-xs font-medium text-gray-700 flex items-center gap-2">
                    <FaLock className="text-indigo-500 text-sm" />
                    Locker Access
                  </span>
                  {viewplan.locker_access ? (
                    <span className="bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Available</span>
                  ) : (
                    <span className="bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Not Available</span>
                  )}
                </div>
                <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200">
                  <span className="text-xs font-medium text-gray-700 flex items-center gap-2">
                    <FaParking className="text-indigo-500 text-sm" />
                    Parking Access
                  </span>
                  {viewplan.parking_access ? (
                    <span className="bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Available</span>
                  ) : (
                    <span className="bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Not Available</span>
                  )}
                </div>
                <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200">
                  <span className="text-xs font-medium text-gray-700 flex items-center gap-2">
                    <FaClock className="text-indigo-500 text-sm" />
                    Max Classes / Month
                  </span>
                  <span className="bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">{viewplan.max_classes_per_month}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-3 flex justify-end bg-gray-50 flex-shrink-0">
          <button
            onClick={() => setview(false)}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md shadow-indigo-200 hover:shadow-lg"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default ViewplanModel;


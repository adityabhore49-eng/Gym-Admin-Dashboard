import React, { useState } from 'react'
import {
    FaUserTie,
    FaPhoneAlt,
    FaEnvelope,
    FaCertificate,
    FaClock,
    FaMoneyBillWave,
    FaUsers,
    FaStar,
    FaTimes,
    FaCalendarAlt,
    FaBriefcase,
} from "react-icons/fa";

const ViewTrainersModel = (props) => {

    const {closeViewModal,viewModal, viewTrainer} = props;

    
  


    return (
        <div>

 {viewModal && viewTrainer && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-2 animate-fadeIn">

    <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl animate-slideUp max-h-[85vh] overflow-y-auto">

      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 rounded-t-2xl">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="bg-white/20 p-2 rounded-lg">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </span>
              Trainer Profile
            </h2>
            <p className="text-blue-100 text-xs mt-1">
              Complete details and information
            </p>
          </div>

          <button
            onClick={closeViewModal}
            className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">

        {/* Profile */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50/50 rounded-xl p-4 mb-5 border border-blue-100/50">
          <div className="flex items-start justify-between">

            <div>
              <h3 className="text-2xl font-bold text-gray-800">
                {viewTrainer.first_name} {viewTrainer.last_name}
              </h3>

              <p className="text-gray-600 text-sm mt-1">
                {viewTrainer.specialization}
              </p>

              <div className="flex items-center gap-2 mt-2">
                <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                  ⭐ {viewTrainer.rating}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    viewTrainer.is_active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {viewTrainer.is_active ? "● Active" : "● Inactive"}
                </span>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500">Hourly Rate</p>
              <p className="text-2xl font-bold text-blue-600">
                ₹{viewTrainer.hourly_rate}
              </p>
            </div>

          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Email
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1 truncate">
              {viewTrainer.email}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Phone
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1">
              {viewTrainer.phone}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Experience
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1">
              {viewTrainer.experience_years} Years
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Certification
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1">
              {viewTrainer.certifications}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Commission
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1">
              {viewTrainer.commission_rate}%
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Working Hours
            </p>
            <p className="font-medium text-gray-800 text-sm mt-1">
              {viewTrainer.working_hours_start} - {viewTrainer.working_hours_end}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 shadow">
            <p className="text-gray-500 text-[11px] uppercase font-semibold">
              Clients
            </p>

            <div className="mt-1">
              <p className="font-medium text-gray-800 text-sm">
                {viewTrainer.current_clients}/{viewTrainer.max_clients}
              </p>

              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                <div
                  className="bg-blue-600 h-1.5 rounded-full"
                  style={{
                    width: `${(viewTrainer.current_clients / viewTrainer.max_clients) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Available Days */}
        <div className="mt-5">
          <p className="text-gray-500 text-[11px] uppercase font-semibold mb-2">
            Available Days
          </p>

          <div className="flex flex-wrap gap-2">
            {viewTrainer.days_available.map((day) => (
              <span
                key={day}
                className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100"
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-5">
          <p className="text-gray-500 text-[11px] uppercase font-semibold mb-2">
            About
          </p>

          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="text-gray-700 text-sm leading-6">
              {viewTrainer.bio}
            </p>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-6 py-4 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">

        <button
          onClick={closeViewModal}
          className="px-5 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Close
        </button>

        <button
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Edit Profile
        </button>

      </div>

    </div>
  </div>
)}

        </div>
    )
}

export default ViewTrainersModel

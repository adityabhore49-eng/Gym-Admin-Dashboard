import React from 'react'
import { FaTimes, FaUser, FaCalendar, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart, FaPills, FaUtensils, FaBullseye, FaIdCard, FaAddressCard } from 'react-icons/fa'
import { IMG_URL } from '../Helper/url_helper'

const ViewMembermodel = (props) => {
  const { viewModal, viewMember, closeViewModal } = props

  // Helper function to render status badge
  const renderStatusBadge = (status) => {
    const statusColors = {
      active: 'bg-emerald-100 text-emerald-700',
      pending: 'bg-amber-100 text-amber-700',
      expired: 'bg-rose-100 text-rose-700',
      inactive: 'bg-gray-100 text-gray-700'
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status?.toLowerCase()] || statusColors.inactive}`}>
        {status || 'N/A'}
      </span>
    )
  }

console.log(viewMember);

  // Helper function to render info row
  const InfoRow = ({ icon: Icon, label, value, colSpan = 1 }) => (
    <div className={`flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors ${colSpan === 2 ? 'col-span-2' : ''}`}>
      <div className="mt-0.5 text-gray-400">
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{label}</p>
        <p className="text-sm text-gray-800 font-medium break-words">{value || 'N/A'}</p>
      </div>
    </div>
  )

  return (
    <div>
      {viewModal && viewMember && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm z-10 border-b border-gray-100 px-8 py-5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <FaUser className="text-white text-lg" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Member Profile</h2>
                  <p className="text-xs text-gray-500">View complete member information</p>
                </div>
              </div>
              <button
                onClick={() => closeViewModal(false)}
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all duration-200"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="p-8">
              {/* Profile Card */}
              <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-2xl p-6 mb-8 border border-blue-100">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="relative">
                    <img
                      src={IMG_URL + "/" + viewMember.profile_image}
                      
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                    />
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-400 border-2 border-white rounded-full"></div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      {viewMember.first_name} {viewMember.last_name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                      <span className="px-3 py-1 bg-white rounded-lg text-sm font-medium text-gray-600 shadow-sm">
                        <FaIdCard className="inline mr-1.5 text-blue-500" />
                        {viewMember.membership_id}
                      </span>
                      {renderStatusBadge(viewMember.membership_status)}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-3 justify-center md:justify-start">
                      <span className="flex items-center gap-1.5 text-sm text-gray-600">
                        <FaEnvelope className="text-blue-500" />
                        {viewMember.email}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-gray-600">
                        <FaPhone className="text-blue-500" />
                        {viewMember.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-800">Personal Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon={FaCalendar} label="Date of Birth" value={viewMember.date_of_birth} />
                  <InfoRow icon={FaUser} label="Gender" value={viewMember.gender} />
                  <InfoRow icon={FaUser} label="Height" value={`${viewMember.height} cm`} />
                  <InfoRow icon={FaUser} label="Weight" value={`${viewMember.weight} kg`} />
                  <InfoRow icon={FaUser} label="Blood Group" value={viewMember.blood_group} />
                </div>
              </div>

              {/* Address */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-800">
                    <FaMapMarkerAlt className="inline mr-2 text-blue-500" />
                    Address
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon={FaAddressCard} label="Address Line 1" value={viewMember.address_line1} />
                  <InfoRow icon={FaAddressCard} label="Address Line 2" value={viewMember.address_line2} />
                  <InfoRow icon={FaMapMarkerAlt} label="City" value={viewMember.city} />
                  <InfoRow icon={FaMapMarkerAlt} label="State" value={viewMember.state} />
                  <InfoRow icon={FaMapMarkerAlt} label="Postal Code" value={viewMember.postal_code} />
                  <InfoRow icon={FaMapMarkerAlt} label="Country" value={viewMember.country} />
                </div>
              </div>

              {/* Membership */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-800">Membership Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon={FaIdCard} label="Plan ID" value={viewMember.membership_plan_id} />
                  <InfoRow icon={FaCalendar} label="Status" value={renderStatusBadge(viewMember.membership_status)} />
                  <InfoRow icon={FaCalendar} label="Join Date" value={viewMember.join_date} />
                  <InfoRow icon={FaCalendar} label="Start Date" value={viewMember.membership_start_date} />
                  <InfoRow icon={FaCalendar} label="End Date" value={viewMember.membership_end_date} />
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-800">
                    <FaHeart className="inline mr-2 text-rose-500" />
                    Emergency Contact
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon={FaUser} label="Contact Name" value={viewMember.emergency_contact_name} />
                  <InfoRow icon={FaUser} label="Relation" value={viewMember.emergency_contact_relation} />
                  <InfoRow icon={FaPhone} label="Contact Phone" value={viewMember.emergency_contact_phone} />
                </div>
              </div>

              {/* Health Information */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-800">Health Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon={FaPills} label="Medical Conditions" value={viewMember.medical_conditions} />
                  <InfoRow icon={FaPills} label="Medications" value={viewMember.medications} />
                  <InfoRow icon={FaUtensils} label="Dietary Restrictions" value={viewMember.dietary_restrictions} />
                  <InfoRow icon={FaBullseye} label="Fitness Goals" value={viewMember.fitness_goals} />
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={() => closeViewModal(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewMembermodel
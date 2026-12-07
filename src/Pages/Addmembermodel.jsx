import React, { useState } from 'react';
import AuthUser from '../Auth/AuthUser';

const AddMemberModal = ({ showModal, setShowModal, handleSave, isRefersh, setIsRefresh,member,setmember }) => {
  if (!showModal) return null;




 

  const { https } = AuthUser()



 
 
  const handelAddmember = () => {
    const formData = new FormData();
    Object.keys(member || {}).forEach((key) => {
      if (key === "profile_image") {
        if (member.profile_image instanceof File) {
          formData.append("profile_image", member.profile_image);
        } else if (typeof member.profile_image === "string" && member.profile_image) {
          formData.append("profile_image", member.profile_image);
        }
      } else if (member[key] !== undefined && member[key] !== null) {
        formData.append(key, member[key]);
      }
    });

    if (id) {
      https
        .put(`/member/update/${id}`, formData)
        .then((res) => {
          console.log(res.data);
          setIsRefresh(isRefersh + 1);
          setShowModal(false);
          setmember({});
        })
        .catch((err) => {
          console.error("Error updating member:", err);
          alert("Failed to update member. Please check all required fields.");
        });
    } else {
      https
        .post("/member/store", formData)
        .then((res) => {
          console.log(res.data);
          setIsRefresh(isRefersh + 1);
          setShowModal(false);
          setmember({});
        })
        .catch((err) => {
          console.error("Error creating member:", err);
          alert("Failed to create member. Please check all required fields.");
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
                Add New Member
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Fill in all member details below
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

          {/* SECTION 1: Profile */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Profile Image Upload */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Profile Image
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="w-full h-32 flex flex-col items-center justify-center border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-8 h-8 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG (MAX. 2MB)</p>
                    </div>
                    <input type="file" onChange={(e) => setmember({ ...member, profile_image: e.target.files[0] })} className="hidden" accept="image/*" />
                  </label>
                </div>
              </div>

              {/* Membership ID */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Membership ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="membership_id"
                  value={member.membership_id}
                  placeholder="Enter membership ID"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  onChange={(e) => setmember({ ...member, membership_id: e.target.value })}
                />
              </div>

              {/* First Name */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={member.first_name}
                  onChange={(e) => setmember({ ...member, first_name: e.target.value })}
                  placeholder="Enter first name"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Last Name */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={member.last_name}
                  onChange={(e) => setmember({ ...member, last_name: e.target.value })}
                  placeholder="Enter last name"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={member.email}
                  onChange={(e) => setmember({ ...member, email: e.target.value })}
                  placeholder="Enter email address"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={member.phone}
                  onChange={(e) => setmember({ ...member, phone: e.target.value })}
                  placeholder="9876543210"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Alternate Phone */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Alternate Phone
                </label>
                <input
                  type="tel"
                  name="alternate_phone"
                  value={member.alternate_phone}
                  onChange={(e) => setmember({ ...member, alternate_phone: e.target.value })}
                  placeholder="9123456780"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Date of Birth */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="date_of_birth"
                  value={member.date_of_birth}
                  onChange={(e) => setmember({ ...member, date_of_birth: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  name="gender"
                  value={member.gender}
                  onChange={(e) => setmember({ ...member, gender: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 2: Address */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
              Address Information
            </h3>
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Address Line 1 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address_line1"
                    value={member.address_line1}
                    onChange={(e) => setmember({ ...member, address_line1: e.target.value })}
                    placeholder="123 MG Road"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Address Line 2
                  </label>
                  <input
                    type="text"
                    name="address_line2"
                    value={member.address_line2}
                    onChange={(e) => setmember({ ...member, address_line2: e.target.value })}
                    placeholder="Near Bus Stand"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={member.city}
                    onChange={(e) => setmember({ ...member, city: e.target.value })}
                    placeholder="Solapur"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={member.state}
                    onChange={(e) => setmember({ ...member, state: e.target.value })}
                    placeholder="Maharashtra"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Postal Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="postal_code"
                    value={member.postal_code}
                    onChange={(e) => setmember({ ...member, postal_code: e.target.value })}
                    placeholder="413001"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={member.country}
                    onChange={(e) => setmember({ ...member, country: e.target.value })}
                    placeholder="India"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Emergency Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
              Emergency Contact
            </h3>
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Emergency Contact Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="emergency_contact_name"
                    value={member.emergency_contact_name}
                    onChange={(e) => setmember({ ...member, emergency_contact_name: e.target.value })}
                    placeholder="Enter Emergency Contact Name"
                    className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Emergency Contact Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="emergency_contact_phone"
                    value={member.emergency_contact_phone}
                    onChange={(e) => setmember({ ...member, emergency_contact_phone: e.target.value })}
                    placeholder="Enter Emergency Contact Number"
                    className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Relation <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="emergency_contact_relation"
                    value={member.emergency_contact_relation}
                    onChange={(e) => setmember({ ...member, emergency_contact_relation: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  >
                    <option value="">Select Relation</option>
                    <option value="Brother">Brother</option>
                    <option value="Sister">Sister</option>
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Friend">Friend</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: Health Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-green-500 rounded-full"></span>
              Health Information
            </h3>
            <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Medical Conditions
                  </label>
                  <input
                    type="text"
                    name="medical_conditions"
                    value={member.medical_conditions}
                    onChange={(e) => setmember({ ...member, medical_conditions: e.target.value })}
                    placeholder="None"
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Medications
                  </label>
                  <input
                    type="text"
                    name="medications"
                    value={member.medications}
                    onChange={(e) => setmember({ ...member, medications: e.target.value })}
                    placeholder="None"
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Dietary Restrictions
                  </label>
                  <select
                    name="dietary_restrictions"
                    value={member.dietary_restrictions}
                    onChange={(e) => setmember({ ...member, dietary_restrictions: e.target.value })}
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  >
                    <option value="None">None</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Vegan">Vegan</option>
                    <option value="Gluten-Free">Gluten-Free</option>
                    <option value="Dairy-Free">Dairy-Free</option>
                    <option value="Keto">Keto</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Fitness Goals <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fitness_goals"
                    value={member.fitness_goals}
                    onChange={(e) => setmember({ ...member, fitness_goals: e.target.value })}
                    placeholder="Fitness Goals"
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={member.height}
                    onChange={(e) => setmember({ ...member, height: e.target.value })}
                    placeholder="175"
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={member.weight}
                    onChange={(e) => setmember({ ...member, weight: e.target.value })}
                    placeholder="70"
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Blood Group
                  </label>
                  <select
                    name="blood_group"
                    value={member.blood_group}
                    onChange={(e) => setmember({ ...member, blood_group: e.target.value })}
                    className="w-full border-2 border-green-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5: Membership Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Membership Details
            </h3>
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Join Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="join_date"
                    value={member.join_date ? member.join_date.slice(0, 10) : ""}
                    onChange={(e) => setmember({ ...member, join_date: e.target.value })}
                    className="w-full border-2 border-blue-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Membership Plan <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="membership_plan"
                    value={member.membership_plan_id}
                    onChange={(e) => setmember({ ...member, membership_plan_id: e.target.value })}
                    className="w-full border-2 border-blue-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  >
                    <option value="">Select Plan</option>
                    <option value="Basic">Basic</option>
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Membership Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="membership_start_date"
                    value={member.membership_start_date ? member.membership_start_date.slice(0, 10) : ""}
                    onChange={(e) => setmember({ ...member, membership_start_date: e.target.value })}
                    className="w-full border-2 border-blue-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Membership End Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="membership_end_date"
                    value={member.membership_end_date ? member.membership_end_date.slice(0, 10) : ""}
                    onChange={(e) => setmember({ ...member, membership_end_date: e.target.value })}
                    className="w-full border-2 border-blue-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Membership Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="membership_status"
                    value={member.membership_status}
                    onChange={(e) => setmember({ ...member, membership_status: e.target.value })}
                    className="w-full border-2 border-blue-200 rounded-xl px-4 py-2.5 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">
                    Is Active <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-3 pt-1">
                    <button type="button" className="relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200 bg-blue-600">


                      <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 transform translate-x-6"></span>
                    </button>
                    <span className="text-sm text-gray-600">Active</span>
                  </div>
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
            onClick={handelAddmember}
            className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <span>{id ? "Update Member" : "Save Member"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMemberModal;
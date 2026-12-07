import React, { useState, useEffect } from 'react'
import AuthUser from '../Auth/AuthUser'

const Addclassesmodel = ({ showModal, setShowModal, setIsRefresh, IsRefresh, setadddata, adddata }) => {
    const { http } = AuthUser()
    const [trainers, setTrainers] = useState([])
    const id = adddata?._id

    useEffect(() => {
        if (showModal) {
            http.get("/trainer/list")
                .then((res) => {
                    setTrainers(res.data || [])
                })
                .catch((err) => {
                    console.log("Error loading trainers:", err)
                })
        }
    }, [showModal])

    const savedata = () => {
        if (id) {
            http.put(`/classes/update/${id}`, { ...adddata })
                .then((res) => {
                    console.log(res.data)
                    setIsRefresh(IsRefresh + 1)
                    setShowModal(false)
                })
                .catch((err) => {
                    console.error("Error updating class:", err)
                    alert("Failed to update class. Please check required fields.")
                })
        } else {
            http.post("/classes/store", adddata)
                .then((res) => {
                    console.log(res.data)
                    setIsRefresh(IsRefresh + 1)
                    setShowModal(false)
                })
                .catch((err) => {
                    console.error("Error creating class:", err)
                    alert("Failed to create class. Please check required fields.")
                })
        }
    }

    return (
        <div>
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        {/* Header */}
                        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-5 rounded-t-2xl z-10">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">{id ? "Edit Class" : "Add New Class"}</h2>
                                    <p className="text-sm text-gray-500 mt-1">Configure class session details</p>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                                >
                                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Trainer Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Trainer <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={adddata.trainer_id || ""}
                                        onChange={(e) => setadddata({ ...adddata, trainer_id: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    >
                                        <option value="">Select Trainer</option>
                                        {trainers.map((t) => (
                                            <option key={t._id} value={`${t.first_name} ${t.last_name}`}>
                                                {t.first_name} {t.last_name} ({t.specialization || "General"})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Class Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Class Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={adddata.class_name}
                                        onChange={(e) => setadddata({ ...adddata, class_name: e.target.value })}
                                        placeholder="e.g., Yoga Flow"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Class Code */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Class Code <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={adddata.class_code}
                                        onChange={(e) => setadddata({ ...adddata, class_code: e.target.value })}
                                        placeholder="e.g., YOGA-101"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Class Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Class Type <span className="text-red-500">*</span>
                                    </label>
                                    <select value={adddata.class_type}
                                        onChange={(e) => setadddata({ ...adddata, class_type: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                                        <option value="yoga">Yoga</option>
                                        <option value="pilates">Pilates</option>
                                        <option value="cardio">Cardio</option>
                                        <option value="strength">Strength</option>
                                        <option value="hiit">HIIT</option>
                                        <option value="dance">Dance</option>
                                        <option value="meditation">Meditation</option>
                                    </select>
                                </div>

                                {/* Difficulty Level */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Difficulty Level <span className="text-red-500">*</span>
                                    </label>
                                    <select value={adddata.difficulty_level}
                                        onChange={(e) => setadddata({ ...adddata, difficulty_level: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="all-levels">All Levels</option>
                                    </select>
                                </div>

                                {/* Location */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Location <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={adddata.location}
                                        onChange={(e) => setadddata({ ...adddata, location: e.target.value })}
                                        placeholder="e.g., Studio A, Room 101"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Day of Week */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Day of Week <span className="text-red-500">*</span>
                                    </label>
                                    <select value={adddata.day_of_week}
                                        onChange={(e) => setadddata({ ...adddata, day_of_week: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                                        <option value="Monday">Monday</option>
                                        <option value="Tuesday">Tuesday</option>
                                        <option value="Wednesday">Wednesday</option>
                                        <option value="Thursday">Thursday</option>
                                        <option value="Friday">Friday</option>
                                        <option value="Saturday">Saturday</option>
                                        <option value="Sunday">Sunday</option>
                                    </select>
                                </div>

                                {/* Start Time */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Start Time <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="time"
                                        value={adddata.start_time}
                                        onChange={(e) => setadddata({ ...adddata, start_time: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* End Time */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        End Time <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="time"
                                        value={adddata.end_time}
                                        onChange={(e) => setadddata({ ...adddata, end_time: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Duration Minutes */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Duration (minutes) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        value={adddata.duration_minutes}
                                        onChange={(e) => setadddata({ ...adddata, duration_minutes: e.target.value })}
                                        placeholder="60"
                                        min="1"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Max Capacity */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Max Capacity <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        value={adddata.max_capacity}
                                        onChange={(e) => setadddata({ ...adddata, max_capacity: e.target.value })}
                                        placeholder="20"
                                        min="1"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Is Recurring */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Recurring
                                    </label>
                                    <select value={adddata.is_recurring}
                                        onChange={(e) => setadddata({ ...adddata, is_recurring: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                                        <option value="false">No</option>
                                        <option value="true">Yes</option>
                                    </select>
                                </div>

                                {/* Is Active */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Active Status
                                    </label>
                                    <select value={adddata.is_active}
                                        onChange={(e) => setadddata({ ...adddata, is_active: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                                        <option value="false">Inactive</option>
                                        <option value="true">Active</option>
                                    </select>
                                </div>

                                {/* Equipment Needed */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Equipment Needed
                                    </label>
                                    <input
                                        type="text"
                                        value={adddata.equipment_needed}
                                        onChange={(e) => setadddata({ ...adddata, equipment_needed: e.target.value })}
                                        placeholder="e.g., Yoga mat, blocks, straps"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Age Restriction */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Age Restriction
                                    </label>
                                    <input
                                        type="number"
                                        value={adddata.age_restriction}
                                        onChange={(e) => setadddata({ ...adddata, age_restriction: e.target.value })}
                                        placeholder="18+"
                                        min="0"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    />
                                </div>

                                {/* Description */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Description <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        rows="3"
                                        value={adddata.description}
                                        onChange={(e) => setadddata({ ...adddata, description: e.target.value })}
                                        placeholder="Describe the class, its benefits, and what participants can expect..."
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                                    />
                                </div>

                                {/* Additional Notes */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Additional Notes
                                    </label>
                                    <textarea
                                        rows="2"
                                        value={adddata.additional_notes}
                                        onChange={(e) => setadddata({ ...adddata, additional_notes: e.target.value })}
                                        placeholder="Any special instructions, prerequisites, or additional information..."
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
                                    />
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-end gap-3 mt-8 pt-4 border-t border-gray-200">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button

                                    onClick={savedata}
                                    className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200"
                                >
                                    {id ? "Update Class" : "Save Class"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}



          


        </div>
    )
}

export default Addclassesmodel
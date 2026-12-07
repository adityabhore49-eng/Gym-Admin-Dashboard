import React, { useEffect, useState } from 'react'
import { FaX } from 'react-icons/fa6'
import AuthUser from '../Auth/AuthUser';
import { IMG_URL } from '../Helper/url_helper';

const AddTrainerModel = ({ showModal, setShowModal,
    closeAddModal,
    isRefersh,
    setIsRefresh, editTrainer, setedittrainer }) => {



    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']










    const [trainer, setTrainer] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        specialization: "",
        certifications: "",
        experience_years: "",
        bio: "",
        profile_image: "",
        hourly_rate: "",
        commission_rate: "",
        working_hours_start: "",
        working_hours_end: "",
        days_available: "",
        max_clients: "",
        current_clients: "",
        is_active: true,
        rating: "",
        total_sessions_complete: ""

    })



    const handleDayToggle = (day) => {
        const currentDays = trainer.days_available || []
        if (currentDays.includes(day)) {
            setTrainer({
                ...trainer,
                days_available: currentDays.filter(d => d !== day)
            })
        } else {
            setTrainer({
                ...trainer,
                days_available: [...currentDays, day]
            })
        }
    }



    const { https } = AuthUser();

    const id = editTrainer?._id

    console.log(id)

    const handleSaveTrainer = () => {


        if (editTrainer) {
            https.put(`/trainer/update/${id}`, { ...trainer, _id: id })


                .then((res) => {

                    console.log(res.data);
                    setIsRefresh(isRefersh + 1);
                    setShowModal(false);



                })
        }

        else {

            https
                .post("/trainer/store", trainer)
                
                
                .then((res) => {

                    console.log(res.data);
                    setIsRefresh(isRefersh + 1);
                    setShowModal(false);



                })

            setShowModal(false);



        }

    };



    useEffect(() => {
        if (editTrainer) {

            setTrainer({ ...editTrainer, days_available: editTrainer.days_available || [] })

        }
    }, [editTrainer])



    return (
        <div>
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 overflow-y-auto">
                    <div className="bg-white w-[600px] max-h-[90vh] overflow-y-auto rounded-xl p-6 my-4">

                        <div className='flex'>


                            <h2 className="text-2xl font-bold mb-5">
                                {id ? "Update Trainer" : "Add Trainer"}
                            </h2>

                            <div className="ml-auto cursor-pointer" onClick={() => { setShowModal(false), setTrainer({}) }}>
                                <FaX />
                            </div>

                        </div>



                        <div className="space-y-4">
                            {/* Profile Image */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Profile Image
                                </label>
                                <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                                    {trainer.profile_image ? (
                                        <img
                                            src={
                                                trainer.profile_image instanceof File
                                                    ? URL.createObjectURL(trainer.profile_image)
                                                    : `${IMG_URL}${trainer.profile_image}`
                                            }
                                            alt="Preview"
                                            className="w-full h-full object-cover rounded-xl"
                                        />
                                    ) : (
                                        <>
                                            <svg
                                                className="w-12 h-12 text-gray-400 mb-3"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M12 16V4m0 0l-4 4m4-4l4 4M4 20h16"
                                                />
                                            </svg>
                                            <p className="text-sm font-medium text-gray-600">
                                                Click to upload image
                                            </p>
                                            <p className="text-xs text-gray-400 mt-1">
                                                JPG, PNG or JPEG
                                            </p>
                                        </>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) =>
                                            setTrainer({
                                                ...trainer,
                                                profile_image: e.target.files[0],
                                            })
                                        }
                                    />
                                </label>
                            </div>

                            {/* First Name */}
                            <input
                                type="text"
                                placeholder="First Name"
                                value={trainer.first_name || ''}
                                onChange={(e) => setTrainer({ ...trainer, first_name: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Last Name */}
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={trainer.last_name || ''}
                                onChange={(e) => setTrainer({ ...trainer, last_name: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Email */}
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={trainer.email || ''}
                                onChange={(e) => setTrainer({ ...trainer, email: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Phone */}
                            <input
                                type="text"
                                placeholder="Phone Number"
                                value={trainer.phone || ''}
                                onChange={(e) => setTrainer({ ...trainer, phone: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Specialization */}
                            <input
                                type="text"
                                placeholder="Specialization"
                                value={trainer.specialization || ''}
                                onChange={(e) => setTrainer({ ...trainer, specialization: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Certifications */}
                            <input
                                type="text"
                                placeholder="Certifications (e.g., ACE Certified Personal Trainer)"
                                value={trainer.certifications || ''}
                                onChange={(e) => setTrainer({ ...trainer, certifications: e.target.value })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Experience Years */}
                            <select
                                value={trainer.experience_years || ''}
                                onChange={(e) => setTrainer({ ...trainer, experience_years: parseInt(e.target.value) || 0 })}
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="">Select Experience Years</option>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39].map(year => (
                                    <option key={year} value={year}>{year} {year === 1 ? 'Year' : 'Years'}</option>
                                ))}
                                <option value="16">40+ Years</option>
                            </select>

                            {/* Bio */}
                            <textarea
                                placeholder="Bio / About the trainer"
                                value={trainer.bio || ''}
                                onChange={(e) => setTrainer({ ...trainer, bio: e.target.value })}
                                className="w-full border rounded-lg p-3 h-24 resize-none"
                            />

                            {/* Hourly Rate */}
                            <input
                                type="number"
                                placeholder="Hourly Rate (₹)"
                                value={trainer.hourly_rate || ''}
                                onChange={(e) => setTrainer({ ...trainer, hourly_rate: parseFloat(e.target.value) || 0 })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Commission Rate */}
                            <input
                                type="number"
                                placeholder="Commission Rate (%)"
                                value={trainer.commission_rate || ''}
                                onChange={(e) => setTrainer({ ...trainer, commission_rate: parseFloat(e.target.value) || 0 })}
                                className="w-full border rounded-lg p-3"
                            />

                            {/* Working Hours */}
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    type="time"
                                    placeholder="Start Time"
                                    value={trainer.working_hours_start || ''}
                                    onChange={(e) => setTrainer({ ...trainer, working_hours_start: e.target.value })}
                                    className="w-full border rounded-lg p-3"
                                />
                                <input
                                    type="time"
                                    placeholder="End Time"
                                    value={trainer.working_hours_end || ''}
                                    onChange={(e) => setTrainer({ ...trainer, working_hours_end: e.target.value })}
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            {/* Days Available */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Days Available
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {daysOfWeek.map(day => (
                                        <button
                                            key={day}
                                            type="button"
                                            onClick={() => handleDayToggle(day)}
                                            className={`px-3 py-1 rounded-full text-sm font-medium transition ${(trainer.days_available || []).includes(day)
                                                ? 'bg-primary text-white'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}
                                        >
                                            {day.slice(0, 3)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Max Clients */}
                            <input
                                type="number"
                                placeholder="Max Clients"
                                value={trainer.max_clients || ''}
                                onChange={(e) => setTrainer({ ...trainer, max_clients: parseInt(e.target.value) || 0 })}
                                className="w-full border rounded-lg p-3"
                            />





                            {/* Status */}

                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => { setShowModal(false), setTrainer({}) }}
                                className="border px-5 py-2 rounded-lg hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveTrainer}
                                className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition"
                            >
                                {id ? "Update Trainer" : "Save Trainer"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AddTrainerModel

import React, { useState, useEffect } from "react";
import AuthUser from "../Auth/AuthUser";

const AddAttendancemodel = ({
  showModal,
  setShowModal,
  IsRefresh,
  setIsRefresh,
  add,
  setadd
}) => {
  const { http } = AuthUser();
  const [members, setMembers] = useState([]);

  useEffect(() => {
    if (showModal) {
      http.get("/member/list")
        .then((res) => setMembers(res.data || []))
        .catch((err) => console.log("Error loading members for attendance:", err));
    }
  }, [showModal]);

  if (!showModal) return null;

  const id = add?._id;

  const savedata = () => {
    if (id) {
      http.put(`/attendance/update/${id}`, { ...add })
        .then((res) => {
          console.log(res.data);
          setIsRefresh(IsRefresh + 1);
          setShowModal(false);
        })
        .catch((err) => {
          console.error("Error updating attendance:", err);
          alert("Failed to update attendance.");
        });
    } else {
      http.post("/attendance/store", add)
        .then((res) => {
          console.log(res.data);
          setIsRefresh(IsRefresh + 1);
          setShowModal(false);
        })
        .catch((err) => {
          console.error("Error creating attendance:", err);
          alert("Failed to record attendance.");
        });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl max-h-[92vh] overflow-hidden bg-white rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {id ? "Edit Attendance" : "Mark Attendance"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Add attendance details for a member
            </p>
          </div>
          <button
            onClick={() => setShowModal(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition"
          >
            <span className="text-xl leading-none">×</span>
          </button>
        </div>

        <div className="max-h-[calc(92vh-145px)] overflow-y-auto">
          <div className="p-6 space-y-7">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Basic Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Member Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Member <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={add.member_id || ""}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        member_id: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  >
                    <option value="">Select Member</option>
                    {members.map((m) => (
                      <option key={m._id} value={m.membership_id || m._id}>
                        {m.first_name} {m.last_name} ({m.membership_id || "No ID"})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="label">
                    Attendance Date
                  </label>

                  <input
                    type="date"
                     value={add.date ? add.date.slice(0, 10) : ""}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        date: e.target.value,
                      })
                    }
                    className="input"
                  />
                </div>

                {/* Attendance Type */}
                <div>
                  <label className="label">
                    Attendance Type
                  </label>

                  <select
                    value={add.attendance_type}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        attendance_type: e.target.value,
                      })
                    }
                    className="input"
                  >
                    <option value="">Select attendance type</option>
                    <option value="morning">Morning</option>
                    <option value="evening">Evening</option>
                    <option value="full day">Full Day</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="label">
                    Status
                  </label>

                  <select
                    value={add.status}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        status: e.target.value,
                      })
                    }
                    className="input"
                  >
                    <option value="">Select status</option>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="late">Late</option>
                    <option value="early_leave">
                      Early Leave
                    </option>
                  </select>
                </div>

              </div>
            </div>

            {/* CHECK IN / OUT */}
            <div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

                <h3 className="text-sm font-semibold text-gray-800">
                  Check-in & Check-out
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Check In */}
                <div>
                  <label className="label">
                    Check-in Time
                  </label>

                  <input
                    type="datetime-local"
                     value={add.check_in_time ? add.check_in_time.slice(0, 16) : ""}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        check_in_time: e.target.value,
                      })
                    }
                    className="input"
                  />
                </div>

                {/* Check Out */}
                <div>
                  <label className="label">
                    Check-out Time
                  </label>

                  <input
                    type="datetime-local"
                    value={add.check_out_time ? add.check_out_time.slice(0, 16) : ""}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        check_out_time: e.target.value,
                      })
                    }
                    className="input"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="label">
                    Duration (Minutes)
                  </label>

                  <input
                    type="number"
                    value={add.duration_minutes}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        duration_minutes: e.target.value,
                      })
                    }
                    placeholder="e.g. 60"
                    className="input"
                  />
                </div>

                {/* Method */}
                <div>
                  <label className="label">
                    Attendance Method
                  </label>

                  <select
                    value={add.method}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        method: e.target.value,
                      })
                    }
                    className="input"
                  >
                    <option value="">Select method</option>
                    <option value="card_scan">Card Scan</option>
                    <option value="barcode">Barcode</option>
                    <option value="manual">Manual</option>
                    <option value="app">App</option>
                  </select>
                </div>

              </div>
            </div>

            {/* DEVICE & CLASS */}
            <div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

                <h3 className="text-sm font-semibold text-gray-800">
                  Device & Class Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Check In Device */}
                <div>
                  <label className="label">
                    Check-in Device
                  </label>

                  <input
                    type="text"
                    value={add.check_in_device}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        check_in_device: e.target.value,
                      })
                    }
                    placeholder="e.g. Reception PC"
                    className="input"
                  />
                </div>

                {/* Check Out Device */}
                <div>
                  <label className="label">
                    Check-out Device
                  </label>

                  <input
                    type="text"
                    value={add.check_out_device}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        check_out_device: e.target.value,
                      })
                    }
                    placeholder="e.g. Reception PC"
                    className="input"
                  />
                </div>

                {/* Class ID */}
                <div>
                  <label className="label">
                    Class ID
                  </label>

                  <input
                    type="number"
                    value={add.class_id}
                    onChange={(e) =>
                      setadd({
                        ...add,
                        class_id: e.target.value,
                      })
                    }
                    placeholder="Enter class ID"
                    className="input"
                  />
                </div>

              </div>
            </div>

            {/* NOTES */}
            <div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

                <h3 className="text-sm font-semibold text-gray-800">
                  Additional Notes
                </h3>
              </div>

              <textarea
                rows="3"
                value={add.notes}
                onChange={(e) =>
                  setadd({
                    ...add,
                    notes: e.target.value,
                  })
                }
                placeholder="Enter additional notes..."
                className="input resize-none"
              />

            </div>

          </div>

           <div className="flex items-center justify-end gap-3 px-6 mb-5 py-4 border-t bg-gray-50">

          <button
            onClick={() => setShowModal(false)}
            className="px-5 py-2.5 text-sm font-medium
                       text-gray-700 bg-white border border-gray-300
                       rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={savedata}
            className="px-6 py-2.5 text-sm font-medium
                       text-white bg-indigo-600
                       rounded-lg hover:bg-indigo-700
                       shadow-sm transition"
          >
            Save Attendance
          </button>

        </div>
        </div>

       
       

      </div>

      
      <style>
        {`
          .label {
            display: block;
            font-size: 0.875rem;
            font-weight: 500;
            color: #374151;
            margin-bottom: 0.4rem;
          }

          .input {
            width: 100%;
            padding: 0.7rem 0.8rem;
            border: 1px solid #d1d5db;
            border-radius: 0.6rem;
            outline: none;
            background: white;
            color: #1f2937;
            font-size: 0.875rem;
            transition: all 0.2s;
          }

          .input:hover {
            border-color: #a5b4fc;
          }

          .input:focus {
            border-color: #6366f1;
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
          }
        `}
      </style>

    </div>
  );
};

export default AddAttendancemodel;



import React from "react";
import {
  IoClose,
  IoPerson,
  IoCalendar,
  IoTime,
  IoPhonePortrait,
  IoInformationCircle,
  IoCheckmarkCircle,
  IoBookmark,
  IoClipboard,
  IoCloseCircle,
} from "react-icons/io5";

const ViewAttendancemodel = ({
  view,
  setview,
  viewmodel,
  setviewmodel,
}) => {
  if (!viewmodel || !view) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b">

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Attendance Details
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              View complete attendance information
            </p>
          </div>

          <button
            onClick={() => {
              setviewmodel(null);
              setview(null);
            }}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <IoClose className="w-6 h-6 text-gray-500" />
          </button>

        </div>

        {/* Body */}
        <div className="p-6">

          {/* Status */}
          <div className="flex items-center justify-between p-4 mb-5 bg-indigo-50 border border-indigo-100 rounded-xl">

            <div>
              <p className="text-xs font-medium text-gray-500 uppercase">
                Attendance Status
              </p>

              <div className="flex items-center gap-2 mt-2">

                <span>

                  {view.status === "present" ? (<IoCheckmarkCircle className="w-5 h-5 text-green-600" />)  : (<IoCloseCircle className="w-5 h-5 text-red-600" />)}
                
                </span>


                <span className={`text-sm font-semibold ${view.status === "present" ? "text-green-600" : "text-red-600"}`}>

                  {view.status || "—"}
                  
                </span>

              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500">
                Duration
              </p>

              <p className="text-sm font-semibold text-gray-800 mt-1">
                {view.duration_minutes
                  ? `${view.duration_minutes} min`
                  : "—"}
              </p>
            </div>

          </div>

          {/* Member Information */}
          <div className="mb-5">

            <div className="flex items-center gap-2 mb-3">
              <IoPerson className="text-indigo-600" />

              <h3 className="font-semibold text-gray-800">
                Member Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <div className="p-4 bg-gray-50 border rounded-xl">
                <p className="text-xs text-gray-500">
                  Member ID
                </p>

                <p className="mt-1 font-medium text-gray-800">
                  {view.member_id || "—"}
                </p>
              </div>

              <div className="p-4 bg-gray-50 border rounded-xl">
                <p className="text-xs text-gray-500">
                  Attendance Date
                </p>

                <p className="mt-1 font-medium text-gray-800">
                  {view.date || "—"}
                </p>
              </div>

              <div className="p-4 bg-gray-50 border rounded-xl">
                <p className="text-xs text-gray-500">
                  Attendance Type
                </p>

                <p className="mt-1 font-medium text-gray-800">
                  {view.attendance_type || "—"}
                </p>
              </div>

              <div className="p-4 bg-gray-50 border rounded-xl">
                <p className="text-xs text-gray-500">
                  Class ID
                </p>

                <p className="mt-1 font-medium text-gray-800">
                  {view.class_id || "—"}
                </p>
              </div>

            </div>

          </div>

          {/* Check In / Check Out */}
          <div className="mb-5">

            <div className="flex items-center gap-2 mb-3">
              <IoTime className="text-indigo-600" />

              <h3 className="font-semibold text-gray-800">
                Check-in & Check-out
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <div className="p-4 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoTime className="text-indigo-500" />
                  Check-in Time
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.check_in_time || "—"}
                </p>
              </div>

              <div className="p-4 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoTime className="text-indigo-500" />
                  Check-out Time
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.check_out_time || "—"}
                </p>
              </div>

              <div className="p-4 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoPhonePortrait className="text-indigo-500" />
                  Check-in Device
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.check_in_device || "—"}
                </p>
              </div>

              <div className="p-4 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoPhonePortrait className="text-indigo-500" />
                  Check-out Device
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.check_out_device || "—"}
                </p>
              </div>

            </div>

          </div>

          {/* Additional Information */}
          <div className="mb-5">

            <div className="flex items-center gap-2 mb-3">
              <IoInformationCircle className="text-indigo-600" />

              <h3 className="font-semibold text-gray-800">
                Additional Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <div className="p-4 bg-gray-50 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoClipboard className="text-indigo-500" />
                  Method
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.method || "—"}
                </p>
              </div>

              <div className="p-4 bg-gray-50 border rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <IoBookmark className="text-indigo-500" />
                  Duration
                </div>

                <p className="mt-2 font-medium text-gray-800">
                  {view.duration_minutes
                    ? `${view.duration_minutes} minutes`
                    : "—"}
                </p>
              </div>

            </div>

          </div>

          {/* Notes */}
          <div>

            <div className="flex items-center gap-2 mb-3">
              <IoInformationCircle className="text-indigo-600" />

              <h3 className="font-semibold text-gray-800">
                Notes
              </h3>
            </div>

            <div className="p-4 bg-gray-50 border rounded-xl">
              <p className="text-sm text-gray-700">
                {view.notes || "No notes available"}
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end px-6 py-4 border-t bg-gray-50">

          <button
            onClick={() => {
              setviewmodel(null);
              setview(null);
            }}
            className="px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
};

export default ViewAttendancemodel;


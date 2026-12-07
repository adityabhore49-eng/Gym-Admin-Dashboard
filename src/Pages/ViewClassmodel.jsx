import React from "react";

const ViewClassmodel = ({ showview, setshowview,viewclass}) => {
  if (!showview) return null;

  return (

    
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-5 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              View Class Details
            </h2>
            <p className="text-sm text-gray-500">
              Complete information of the class
            </p>
          </div>

          <button
            onClick={() => setshowview(false)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Trainer ID
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
              {viewclass.trainer_id}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Class Name
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.class_name}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Class Code
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.class_code}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Class Type
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.class_type}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Difficulty Level
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.difficulty_level}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Location
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.location}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Day Of Week
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.day_of_week}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Start Time
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.start_time}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              End Time
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.end_time}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Duration
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.duration_minutes}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Max Capacity
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.max_capacity}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Recurring
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.is_recurring}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Active Status
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.is_active}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Equipment Needed
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.equipment_needed}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Age Restriction
            </label>
            <div className="bg-gray-100 border rounded-lg px-4 py-2.5">
             {viewclass.age_restriction}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Description
            </label>
            <div className="bg-gray-100 border rounded-lg min-h-[90px] px-4 py-3">
             {viewclass.description}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Additional Notes
            </label>
            <div className="bg-gray-100 border rounded-lg min-h-[90px] px-4 py-3">
             {viewclass.additional_notes}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="border-t p-5 flex justify-end">
          <button
            onClick={() => setshowview(false)}
            className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default ViewClassmodel;
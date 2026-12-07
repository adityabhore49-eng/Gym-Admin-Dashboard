import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaClipboardCheck,
  FaEye,
  FaEdit,
  FaTrash
} from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";
import AddAttendancemodel from "./AddAttendancemodel";
import ViewAttendancemodel from "./ViewAttendancemodel";

function Attendance() {


  const [IsRefresh, setIsRefresh] = useState(0)

  const [showModal, setShowModal] = useState(false);
  const [viewmodel, setviewmodel] = useState(false)

  const handleMarkAttendance = () => {
    setShowModal(true);
    setadd({})
  };


  const [add, setadd] = useState({
      member_id: "",
      check_in_time: "",
      check_out_time: "",
      date: "",
      attendance_type: "",
      method: "",
      check_in_device: "",
      check_out_device: "",
      class_id: "",
      duration_minutes: "",
      status: "",
      notes: "",
    });



  const [view, setview] = useState(null)


  const handleView = (attendance) => {

    setview(attendance)

    setviewmodel(true)

  }


const handleEdit =(data)=>{

  setShowModal(true)

  setadd(data)

}



  const handleSaveAttendance = () => {
    setShowModal(false);
  };






  const [viewattendance, setviewattendance] = useState([])


  const { http } = AuthUser()

  const getattendance = () => {
    http.get("/attendance/list")

      .then((res) => {
        setviewattendance(res.data)
        console.log("I am in Action")
      }).catch((err) => {
        console.log(err)
        console.log("Error  in Attendance")
      })
  }


  const handledelete = (id) => {

    http.delete(`/attendance/delete/${id}`)
    setIsRefresh(IsRefresh + 1)

  }


  useEffect(() => {
    getattendance()
  }, [IsRefresh])

  return (
    <div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

        <div className="flex gap-4">
          <div className="bg-white rounded-xl shadow-sm px-5 py-3">
            <p className="text-xs text-gray-500">Present Today</p>
            <p className="text-lg font-bold text-green-600">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm px-5 py-3">
            <p className="text-xs text-gray-500">Absent Today</p>
            <p className="text-lg font-bold text-red-500">0</p>
          </div>
        </div>

        <button
          onClick={handleMarkAttendance}
          className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <FaClipboardCheck />
          Mark Attendance
        </button>

      </div>


      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm p-5 overflow-x-auto">

        <table className="w-full text-sm text-left min-w-[800px]">

          <thead>
            <tr className="text-gray-500 border-b border-gray-100">

              <th className="pb-3 px-3 font-medium">
                Member ID
              </th>

              <th className="pb-3 px-3 font-medium">
                Date
              </th>

              <th className="pb-3 px-3 font-medium">
                Check-in Time
              </th>

              <th className="pb-3 px-3 font-medium">
                Check-out Time
              </th>

              <th className="pb-3 px-3 font-medium">
                Status
              </th>

              <th className="pb-3 px-3 font-medium text-right">
                Action
              </th>

            </tr>
          </thead>





          <tbody>


            {viewattendance.map((data, key) => (

              <tr key={key} className="border-b border-gray-50 hover:bg-gray-50">

                {/* Member ID */}
                <td className="py-3 px-3 font-medium text-gray-800">
                  {data.member_id}
                </td>

                {/* Date */}
                <td className="py-3 px-3 text-gray-600">
                  {data.date}
                </td>

                {/* Check In */}
                <td className="py-3 px-3 text-gray-600">
                  {data.check_in_time}
                </td>

                {/* Check Out */}
                <td className="py-3 px-3 text-gray-600">
                  {data.check_out_time}
                </td>

                {/* Status */}
                <td className="py-3 px-3">
                  <span className={`flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full text-xs font-medium ${data.status === "present"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`} >

                    <FaCheckCircle />
                    {data.status}
                  </span>

                </td>

                {/* Actions */}
                <td className="py-3 px-3">

                  <div className="flex items-center justify-end gap-2">

                    {/* View */}
                    <button

                      onClick={() => handleView(data)}
                      className="bg-green-100 text-green-600 p-2 rounded-lg hover:bg-green-600 hover:text-white transition"
                      title="View"
                    >
                      <FaEye />
                    </button>

                    {/* Edit */}
                    <button
                    onClick={()=>handleEdit(data)}
                      className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>

                    {/* Delete */}
                    <button

                      onClick={() => handledelete(data._id)}
                      className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>



      <AddAttendancemodel


        setShowModal={setShowModal}
        showModal={showModal}
        IsRefresh={IsRefresh}
        setIsRefresh={setIsRefresh}
        add={add}
        setadd={setadd}

      />



      <ViewAttendancemodel

        setviewmodel={setviewmodel}
        viewmodel={viewmodel}
        setview={setview}
        view={view}



      />


    </div>
  );
}

export default Attendance;


import { FaUsers, FaUserCheck, FaMoneyBillWave, FaClipboardCheck } from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";
import { useEffect, useState } from "react";






// Recently joined members




// Members whose plans are expiring soon





// Weekly attendance count (Mon - Sun) for the simple bar chart
const weeklyAttendance = [
  { day: "Mon", count: 90 },
  { day: "Tue", count: 120 },
  { day: "Wed", count: 100 },
  { day: "Thu", count: 140 },
  { day: "Fri", count: 128 },
  { day: "Sat", count: 160 },
  { day: "Sun", count: 70 },
];


// ---------- COMPONENT ----------

function Dashboard() {

  const [expiringMembers, setexpiringMembers] = useState([])


  const [recentMembers, setrecentMembers] = useState([])




  const maxAttendance = Math.max(...weeklyAttendance.map((d) => d.count));


  const { http } = AuthUser()

  const getdata = async () => {
    await http.get("/member/list")

      .then((res) => {
        setrecentMembers(res.data)
        setexpiringMembers(res.data)
      }).catch((err) => {
        console.log(err)
        console.log("Error in members")
      })
  }


  useEffect(() => {
    getdata()
  }, [])


  const attendance = new Date()


  return (
    <div className="space-y-6 ">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 flex">

        <div

          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
        >
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-blue-100 text-blue-600`}>
            <FaUsers />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Members</p>
            <p className="text-xl font-bold text-gray-800">{recentMembers.length}</p>
          </div>
        </div>


        <div

          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
        >
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-green-100 text-green-600`}>
            <FaUserCheck />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Members</p>
            <p className="text-xl font-bold text-gray-800">{recentMembers.filter((data) => data.membership_status === "Active").length}</p>
          </div>
        </div>


        <div

          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
        >
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-yellow-100 text-yellow-600`}>
            <FaMoneyBillWave />
          </div>
          <div>
            <p className="text-sm text-gray-500">Monthly Revenue</p>
            <p className="text-xl font-bold text-gray-800">{recentMembers.length}</p>
          </div>
        </div>


        <div

          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
        >
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-purple-100 text-purple-600`}>
            <FaClipboardCheck />
          </div>
          <div>
            <p className="text-sm text-gray-500">Today's Attendance</p>
            <p className="text-xl font-bold text-gray-800">{recentMembers.length}</p>
          </div>
        </div>



      </div>

      {/* ---- Recent Members + Expiry List ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Members Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">
              Recent Members
            </h3>

            <span className="text-xs text-gray-400">
              Latest 5
            </span>
          </div>

          <div className="overflow-x-auto max-h-72 overflow-y-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-500 border-b border-gray-100">
                  <th className="pb-2 font-medium">Name</th>
                  <th className="pb-2 font-medium">Plan</th>
                  <th className="pb-2 font-medium">Join Date</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentMembers.length > 0 ? (
                  recentMembers.slice(0, 5).map((member) => (





                    <tr
                      key={member._id || member.id}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition"
                    >
                      <td className="py-3 text-gray-800 font-medium">
                        {member.first_name} {member.last_name}
                      </td>

                      <td className="py-3 text-gray-600">
                        {member.membership_plan_id}
                      </td>

                      <td className="py-3 text-gray-600">
                        {member.join_date}
                      </td>

                      <td className="py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${member.membership_status === "Active"
                            ? "bg-green-100 text-green-600"
                            : member.membership_status === "Pending"
                              ? "bg-blue-100 text-blue-500"
                              : "bg-red-100 text-red-500"
                            }`}
                        >
                          {member.membership_status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="py-8 text-center text-gray-500"
                    >
                      No members found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Membership Expiry List */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-4">Membership Expiry</h3>
          <div className="space-y-3">
            {expiringMembers.length > 0 && expiringMembers.slice(0, 3).map((member) => {


              const today = new Date();

              const expiryDate = new Date(member.membership_end_date);

              const diff = expiryDate - today;

              const daysleft = Math.ceil(
                diff / (1000 * 60 * 60 * 24)
              );


              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">{member.first_name} {member.last_name}</p>
                    <p className="text-xs text-gray-500">{member.plan} Plan</p>
                  </div>
                  <span className="text-xs font-semibold text-red-500">


                    {daysleft > 0 ? `${daysleft} days left` : "Expired"}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ---- Weekly Attendance Bar Chart (simple CSS bars, no chart library needed) ---- */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="text-base font-semibold text-gray-800 mb-6">Weekly Attendance</h3>
        <div className="flex items-end justify-between h-48 gap-3">
          {weeklyAttendance.map((data) => (
            <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
              {/* Bar height is calculated as a % of the max attendance value */}
              <div className="w-full flex items-end justify-center h-full">
                <div
                  className="w-full max-w-[36px] bg-primary rounded-t-md hover:opacity-80 transition-opacity"
                  style={{ height: `${(data.count / maxAttendance) * 100}%` }}
                  title={`${data.count} members`}
                ></div>
              </div>
              <span className="text-xs text-gray-500">{data.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
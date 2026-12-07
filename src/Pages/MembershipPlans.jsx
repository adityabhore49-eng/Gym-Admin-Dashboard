

import { FaCheckCircle, FaEdit, FaPlus, FaTimesCircle } from "react-icons/fa";
import AddMembershipPlanmodel from "./AddMembershipPlanmodel";
import { FaCross, FaEye, FaTrash } from "react-icons/fa6";
import { useEffect, useState } from "react";
import AuthUser from "../Auth/AuthUser";
import ViewplanModel from "./ViewplanModel";

function MembershipPlans() {

  const [showModal, setShowModal] = useState(false)
  const [view, setview] = useState(false)



  const [isRefersh, setIsRefresh] = useState(0)

  const [plan, setplan] = useState([])

  const [viewplan, setviewplan] = useState(null)

  const Viewmodel = (data) => {

    setviewplan(data)


    setview(true)

  }


  const [mplan, setmplan] = useState({
    plan_name: "",
    plan_code: "",
    description: "",
    duration_months: "",
    duration_days: "",
    price: "",
    discount_price: "",
    joining_fee: "",

    features: {
      gym_access: false,
      personal_training: false,
      diet_plan: false,
      steam_bath: false,
    },

    is_active: "",
    is_popular: "",
    trial_days: "",
    max_classes_per_month: "",
    includes_personal_trainers: "",
    locker_access: "",
    parking_access: "",
    guest_passes: "",
    created_at: "",
    updated_at: ""
  })

  const handleEdit = (data) => {

    setmplan(data)

    setShowModal(true)



  }


  const { http } = AuthUser()

  const deleted = (id) => {
    http.delete(`/membership/delete/${id}`)
    setIsRefresh(isRefersh + 1)
  }

  const getplan = async () => {

    http.get("/membership/list")
      .then((res) => {
        setplan(res.data)
        setIsRefresh(isRefersh + 1)
      }).catch((err) => {
        console.log(err)
        console.log("Error in Plan")
      })

  }

  useEffect(() => {

    getplan()

  }, [isRefersh])


  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <div className="flex justify-between items-center">
          <div className="flex items-center justify-between px-6 py-5 border-b bg-gradient-to-r from-blue-50 to-indigo-50 w-full">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Membership Plans
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Manage all gym membership plans
              </p>
            </div>

            <button onClick={() => setShowModal(true,setmplan({}))} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-md transition">
              <FaPlus />
              Add Plan
            </button>
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr className="text-gray-600 text-sm">
              <th className="text-left px-6 py-4">Plan</th>
              <th className="text-left px-6 py-4">Price</th>
              <th className="text-left px-6 py-4">Duration</th>
              <th className="text-left px-6 py-4">Features</th>
              <th className="text-center px-6 py-4">Popular</th>
              <th className="text-right px-6 py-4">Action</th>
            </tr>
          </thead>


          <tbody>


            {plan.length > 0 && plan.map((data, key) => (


              <tr className="border-b hover:bg-blue-50 transition">
                <td className="px-6 py-5">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {data.plan_name}
                    </h3>

                  </div>
                </td>

                <td className="px-6 py-5">
                  <span className="text-green-600 font-bold text-lg">
                    {data.price}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {data.duration_months}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {data.features?.gym_access == true ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-600" />}

                      <span>Gym Access</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">

                      {data.features?.personal_training == true ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-600" />}

                      <span>Personal Training</span>

                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {data.features?.diet_plan == true ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-600" />}
                      <span>Diet Plan</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {data.features?.steam_bath == true ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-600" />}
                      <span>Steam Bath</span>
                    </div>

                  </div>
                </td>

                <td className="px-6 py-5 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${data.is_popular
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                      }`}
                  >
                    {data.is_popular ? "Popular" : "Not Popular"}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex justify-end items-center gap-2">
                    <button onClick={() => Viewmodel(data)} className="w-10 h-10 rounded-lg bg-green-100 text-green-600 hover:bg-green-600 hover:text-white transition duration-200 flex items-center justify-center">
                      <FaEye />
                    </button>
                    <button onClick={() => handleEdit(data)} className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition duration-200 flex items-center justify-center">
                      <FaEdit />
                    </button>
                    <button onClick={() => deleted(data._id)} className="w-10 h-10 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition duration-200 flex items-center justify-center">
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>

            ))}
          </tbody>
        </table>
      </div>

      <AddMembershipPlanmodel

        showModal={showModal}
        setShowModal={setShowModal}
        setmplan={setmplan}
        mplan={mplan}
        isRefersh={isRefersh}
        setIsRefresh={setIsRefresh}

      />


      <ViewplanModel

        view={view}
        setview={setview}
        viewplan={viewplan}



      />



    </div>
  );
}

export default MembershipPlans;
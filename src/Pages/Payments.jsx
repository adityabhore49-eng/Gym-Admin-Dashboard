import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaEye, FaWallet, FaRupeeSign } from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";
import AddPayment from "./AddPayment";
import ViewPayment from "./ViewPayment";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [viewPayment, setViewPayment] = useState(null);
  const [isRefersh, setIsRefresh] = useState(0);
  const [add, setadd] = useState({
    member_id: "",
    membership_plan_id: "",
    amount: "",
    payment_date: "",
    payment_method: "",
    payment_status: "",
    transaction_id: "",
    notes: "",
  });

  const { http } = AuthUser();
  const { https } = AuthUser();

  const getpayment = async () => {
    await http
      .get("/payment/list")
      .then((res) => {
        setPayments(res.data);
      })
      .catch((err) => {
        console.log(err);
        console.log("Error in payments");
      });
  };

  useEffect(() => {
    getpayment();
  }, [isRefersh]);

  const totalRevenue = payments.reduce((acc, payment) => {
    return acc + (parseFloat(payment.amount) || 0);
  }, 0);

  const handledelete = async (id) => {
    await https
      .delete(`/payment/delete/${id}`)
      .then(() => {
        setIsRefresh(isRefersh + 1);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleView = (data) => {
    setViewPayment(data);
    setViewModal(true);
  };

  const handleEdit = (data) => {
    setadd(data);
    setShowModal(true);
  };

  const handleSave = () => {
    setShowModal(false);
  };

  const closeViewModal = () => {
    setViewModal(false);
    setViewPayment(null);
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || "";
    if (statusLower === "paid" || statusLower === "success" || statusLower === "completed") {
      return "bg-green-100 text-green-700";
    } else if (statusLower === "pending") {
      return "bg-yellow-100 text-yellow-700";
    } else if (statusLower === "failed" || statusLower === "cancelled" || statusLower === "rejected") {
      return "bg-red-100 text-red-700";
    } else {
      return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-4 md:p-4 lg:p-8  max-w-full">
      {/* Top Section - Revenue Card + Add Button */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
        {/* Total Revenue Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg shadow-blue-500/25 p-5 flex items-center gap-4  min-w-[200px]">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <FaWallet className="text-white text-2xl" />
          </div>
          <div>
            <p className="text-sm font-medium text-blue-100">Total Revenue Collected</p>
            <p className="text-2xl font-bold text-white tracking-tight">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Add Payment Button */}
        <button
          onClick={() => {
            setShowModal(true);
            setadd({});
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 flex-shrink-0 w-full lg:w-auto justify-center"
        >
          <FaPlus className="text-sm" />
          Add Payment
        </button>
      </div>

      {/* Payment History Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80">
          <h3 className="text-base font-semibold text-slate-800">Payment History</h3>
          <p className="text-sm text-slate-500">Manage and track all payment transactions</p>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block">
          <div className="max-h-[500px] overflow-y-auto">
            <table className="w-full table-fixed">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/95 border-b border-slate-200">
                  <th className="w-[15%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Member ID
                  </th>
                  <th className="w-[15%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="w-[18%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="w-[17%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="w-[15%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="w-[20%] py-4 px-4 text-center text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.length > 0 ? (
                  payments.map((data, key) => (
                    <tr
                      key={key}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-4 text-sm font-medium text-slate-700 truncate">
                        {data.member_id?.membership_id || data.member_id || "-"}
                      </td>
                      <td className="py-3.5 px-4 text-sm text-slate-600 truncate">
                        {data.membership_plan_id || "-"}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-sm font-semibold text-slate-800">
                          ₹{parseFloat(data.amount).toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-sm text-slate-600">
                        {data.payment_date}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
                            data.payment_status
                          )}`}
                        >
                          {data.payment_status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleView(data)}
                            className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:scale-105"
                            title="View"
                          >
                            <FaEye size={14} />
                          </button>
                          <button
                            onClick={() => handleEdit(data)}
                            className="p-2 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-all duration-200 hover:scale-105"
                            title="Edit"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => handledelete(data._id)}
                            className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200 hover:scale-105"
                            title="Delete"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-16 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="text-6xl mb-4">💰</div>
                        <p className="text-base font-medium text-slate-600">No payments found</p>
                        <p className="text-sm text-slate-400 mt-1">Start by adding your first payment</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          <div className="max-h-[500px] overflow-y-auto">
            {payments.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {payments.map((data, key) => (
                  <div key={key} className="p-4 hover:bg-slate-50/70 transition-colors duration-150">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                          Member: {data.member_id?.membership_id || data.member_id || "-"}
                        </p>
                        <p className="text-sm text-slate-600">Plan: {data.membership_plan_id || "-"}</p>
                      </div>
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold capitalize flex-shrink-0 ml-2 ${getStatusColor(
                          data.payment_status
                        )}`}
                      >
                        {data.payment_status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm mt-2">
                      <div>
                        <span className="text-slate-400">Amount:</span>
                        <span className="text-slate-700 font-semibold ml-1">
                          ₹{parseFloat(data.amount).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">Date:</span>
                        <span className="text-slate-600 ml-1">{data.payment_date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => handleView(data)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all duration-200"
                      >
                        <FaEye size={13} /> View
                      </button>
                      <button
                        onClick={() => handleEdit(data)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-all duration-200"
                      >
                        <FaEdit size={13} /> Edit
                      </button>
                      <button
                        onClick={() => handledelete(data._id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200"
                      >
                        <FaTrash size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="text-6xl mb-4">💰</div>
                  <p className="text-base font-medium text-slate-600">No payments found</p>
                  <p className="text-sm text-slate-400 mt-1">Start by adding your first payment</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddPayment
        showModal={showModal}
        setShowModal={setShowModal}
        handleSave={handleSave}
        isRefersh={isRefersh}
        setIsRefresh={setIsRefresh}
        add={add}
        setadd={setadd}
      />

      <ViewPayment
        viewModal={viewModal}
        viewPayment={viewPayment}
        closeViewModal={closeViewModal}
      />
    </div>
  );
}

export default Payments;
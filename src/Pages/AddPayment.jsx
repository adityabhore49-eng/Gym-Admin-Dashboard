import React, { useState, useEffect } from "react";
import AuthUser from "../Auth/AuthUser";

const AddPayment = ({ showModal, setShowModal, add, setadd, isRefersh, setIsRefresh }) => {
  const { http } = AuthUser();
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    if (showModal) {
      http.get("/member/list")
        .then((res) => setMembers(res.data || []))
        .catch((err) => console.log("Error loading members for payment:", err));

      http.get("/membership/list")
        .then((res) => setPlans(res.data || []))
        .catch((err) => console.log("Error loading plans for payment:", err));
    }
  }, [showModal]);

  if (!showModal) return null;

  const id = add?._id;

  const handleAdd = () => {
    if (id) {
      http.put(`/payment/update/${id}`, { ...add })
        .then((res) => {
          console.log(res.data);
          setIsRefresh(isRefersh + 1);
          setShowModal(false);
          setadd({});
        })
        .catch((err) => {
          console.error("Error updating payment:", err);
          alert("Failed to update payment.");
        });
    } else {
      http.post("/payment/store", add)
        .then((res) => {
          console.log(res.data);
          setIsRefresh(isRefersh + 1);
          setShowModal(false);
          setadd({});
        })
        .catch((err) => {
          console.error("Error creating payment:", err);
          alert("Failed to record payment.");
        });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-white border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {id ? "Edit Payment" : "Add Payment"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter payment details
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="flex items-center justify-center w-9 h-9 text-xl text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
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
                    member_id: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select Member</option>
                {members.map((m) => (
                  <option key={m._id} value={m.membership_id || m._id}>
                    {m.first_name} {m.last_name} ({m.membership_id || "No ID"})
                  </option>
                ))}
              </select>
            </div>

            {/* Invoice Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Invoice Number <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={add.invoice_number || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    invoice_number: e.target.value
                  })
                }
                placeholder="INV-001"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Payment Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Payment Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                value={
                  add.payment_date
                    ? add.payment_date.slice(0, 10)
                    : ""
                }
                onChange={(e) =>
                  setadd({
                    ...add,
                    payment_date: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Amount <span className="text-red-500">*</span>
              </label>

              <input
                type="number"
                value={add.amount || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    amount: e.target.value
                  })
                }
                placeholder="Enter amount"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Payment Method <span className="text-red-500">*</span>
              </label>

              <select
                value={add.payment_method || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    payment_method: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select method</option>
                <option value="cash">Cash</option>
                <option value="credit_card">Credit Card</option>
                <option value="debit_card">Debit Card</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="upi">UPI</option>
                <option value="online">Online</option>
                <option value="cheque">Cheque</option>
              </select>
            </div>

            {/* Payment Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Payment Status
              </label>

              <select
                value={add.payment_status || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    payment_status: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
                <option value="partially_paid">Partially Paid</option>
              </select>
            </div>

            {/* Transaction ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Transaction ID
              </label>

              <input
                type="text"
                value={add.transaction_id || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    transaction_id: e.target.value
                  })
                }
                placeholder="Enter transaction ID"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Membership Plan Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Membership Plan <span className="text-red-500">*</span>
              </label>

              <select
                value={add.membership_plan_id || ""}
                onChange={(e) => {
                  const selectedPlan = plans.find(p => (p.plan_name === e.target.value || p.plan_code === e.target.value || p._id === e.target.value));
                  setadd({
                    ...add,
                    membership_plan_id: e.target.value,
                    amount: selectedPlan ? (selectedPlan.discount_price || selectedPlan.price || add.amount) : add.amount
                  });
                }}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select Plan</option>
                {plans.map((p) => (
                  <option key={p._id} value={p.plan_name || p.plan_code || p._id}>
                    {p.plan_name} (₹{p.price || p.discount_price || 0})
                  </option>
                ))}
              </select>
            </div>

            {/* Billing Cycle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Billing Cycle <span className="text-red-500">*</span>
              </label>

              <select
                value={add.billing_cycle || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    billing_cycle: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Select billing cycle</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="half_yearly">Half Yearly</option>
                <option value="yearly">Yearly</option>
                <option value="one_time">One Time</option>
              </select>
            </div>

            {/* Payment For */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Payment For <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={add.payment_for || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    payment_for: e.target.value
                  })
                }
                placeholder="Membership / Personal Training"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Due Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                value={
                  add.due_date
                    ? add.due_date.slice(0, 10)
                    : ""
                }
                onChange={(e) =>
                  setadd({
                    ...add,
                    due_date: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Paid Through Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Paid Through Date
              </label>

              <input
                type="date"
                value={
                  add.paid_through_date
                    ? add.paid_through_date.slice(0, 10)
                    : ""
                }
                onChange={(e) =>
                  setadd({
                    ...add,
                    paid_through_date: e.target.value
                  })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Discount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Discount Applied
              </label>

              <input
                type="number"
                min="0"
                value={add.discount_applied ?? 0}
                onChange={(e) =>
                  setadd({
                    ...add,
                    discount_applied: e.target.value
                  })
                }
                placeholder="0"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Late Fee */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Late Fee
              </label>

              <input
                type="number"
                min="0"
                value={add.late_fee ?? 0}
                onChange={(e) =>
                  setadd({
                    ...add,
                    late_fee: e.target.value
                  })
                }
                placeholder="0"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Tax Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Tax Amount
              </label>

              <input
                type="number"
                min="0"
                value={add.tax_amount ?? 0}
                onChange={(e) =>
                  setadd({
                    ...add,
                    tax_amount: e.target.value
                  })
                }
                placeholder="0"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Receipt URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Receipt URL
              </label>

              <input
                type="text"
                value={add.receipt_url || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    receipt_url: e.target.value
                  })
                }
                placeholder="Receipt URL"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">

              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Notes
              </label>

              <textarea
                rows="3"
                value={add.notes || ""}
                onChange={(e) =>
                  setadd({
                    ...add,
                    notes: e.target.value
                  })
                }
                placeholder="Enter payment notes..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none resize-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-7 pt-5 border-t border-gray-200">

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
            >
              {id ? "Update Payment" : "Save Payment"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AddPayment;
import React from "react";

const ViewPayment = ({
  viewPayment,
  viewModal,
  setViewModal
}) => {

  if (!viewModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-white border-b border-gray-200">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Payment Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Complete information about this payment
            </p>
          </div>

          <button
            type="button"
            onClick={() => setViewModal(false)}
            className="flex items-center justify-center w-9 h-9 text-xl text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition"
          >
            ×
          </button>

        </div>


        {/* Content */}
        <div className="p-6">

          {/* Payment Overview */}
          <div className="mb-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-sm font-semibold text-gray-800">
                Payment Overview
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Amount */}
              <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                <p className="text-xs font-medium text-gray-500">
                  Amount
                </p>

                <p className="mt-1 text-xl font-bold text-green-700">
                  ₹{viewPayment?.amount || "0"}
                </p>
              </div>

              {/* Status */}
              <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                <p className="text-xs font-medium text-gray-500">
                  Payment Status
                </p>

                <span
                  className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-medium ${
                    viewPayment?.payment_status === "completed"
                      ? "bg-green-100 text-green-700"
                      : viewPayment?.payment_status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : viewPayment?.payment_status === "failed"
                      ? "bg-red-100 text-red-700"
                      : viewPayment?.payment_status === "refunded"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {viewPayment?.payment_status || "—"}
                </span>
              </div>

              {/* Payment Method */}
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <p className="text-xs font-medium text-gray-500">
                  Payment Method
                </p>

                <p className="mt-1 text-sm font-semibold text-blue-700">
                  {viewPayment?.payment_method || "—"}
                </p>
              </div>

            </div>

          </div>


          {/* Basic Information */}
          <div className="mb-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-sm font-semibold text-gray-800">
                Basic Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

              <div>
                <p className="text-xs text-gray-500">
                  Member ID
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.member_id || "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Invoice Number
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.invoice_number || "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Payment Date
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.payment_date
                    ? new Date(viewPayment.payment_date).toLocaleDateString("en-IN")
                    : "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Membership Plan ID
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.membership_plan_id || "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Billing Cycle
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800 capitalize">
                  {viewPayment?.billing_cycle?.replace("_", " ") || "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Payment For
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.payment_for || "—"}
                </p>
              </div>

            </div>

          </div>


          {/* Transaction Information */}
          <div className="mb-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-sm font-semibold text-gray-800">
                Transaction Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

              <div>
                <p className="text-xs text-gray-500">
                  Transaction ID
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800 break-all">
                  {viewPayment?.transaction_id || "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Due Date
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.due_date
                    ? new Date(viewPayment.due_date).toLocaleDateString("en-IN")
                    : "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Paid Through Date
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {viewPayment?.paid_through_date
                    ? new Date(viewPayment.paid_through_date).toLocaleDateString("en-IN")
                    : "—"}
                </p>
              </div>


              <div>
                <p className="text-xs text-gray-500">
                  Receipt URL
                </p>

                {viewPayment?.receipt_url ? (
                  <a
                    href={viewPayment.receipt_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 break-all"
                  >
                    viewPayment Receipt
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    —
                  </p>
                )}

              </div>

            </div>

          </div>


          {/* Charges */}
          <div className="mb-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-sm font-semibold text-gray-800">
                Charges & Adjustments
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500">
                  Discount Applied
                </p>

                <p className="mt-1 text-lg font-semibold text-gray-800">
                  ₹{viewPayment?.discount_applied ?? 0}
                </p>
              </div>


              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500">
                  Late Fee
                </p>

                <p className="mt-1 text-lg font-semibold text-gray-800">
                  ₹{viewPayment?.late_fee ?? 0}
                </p>
              </div>


              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500">
                  Tax Amount
                </p>

                <p className="mt-1 text-lg font-semibold text-gray-800">
                  ₹{viewPayment?.tax_amount ?? 0}
                </p>
              </div>

            </div>

          </div>


          {/* Notes */}
          <div className="mb-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-sm font-semibold text-gray-800">
                Notes
              </h3>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">

              <p className="text-sm leading-6 text-gray-700">
                {viewPayment?.notes || "No notes available."}
              </p>

            </div>

          </div>


          {/* Footer */}
          <div className="flex justify-end pt-5 border-t border-gray-200">

            <button
              type="button"
              onClick={() => setviewPaymentmodel(false)}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ViewPayment;
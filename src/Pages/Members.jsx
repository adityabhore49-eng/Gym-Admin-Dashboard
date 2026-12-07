import { useEffect, useState } from "react";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";
import ViewMembermodel from "./ViewMembermodel";
import { IMG_URL } from "../Helper/url_helper";
import Addmembermodel from "./Addmembermodel";

function Members() {
  const [viewModal, setViewModal] = useState(false);
  const [viewMember, setViewMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isRefersh, setIsRefresh] = useState(0);
  const [members, setMembers] = useState([]);
  const [member, setmember] = useState({
    membership_id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    alternate_phone: "",
    date_of_birth: "",
    gender: "Male",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
    emergency_contact_relation: "",
    medical_conditions: "",
    medications: "",
    dietary_restrictions: "",
    fitness_goals: "",
    height: "",
    weight: "",
    blood_group: "",
    join_date: "",
    membership_plan_id: "",
    membership_start_date: "",
    membership_end_date: "",
    membership_status: "",
    is_active: true,
    profile_image: "",
  });

  const filterdMembers = members.filter((data) => {
    const search = searchTerm.toLowerCase();
    return (
      `${data.first_name} ${data.last_name}`.toLowerCase().includes(search) ||
      data.membership_id?.toLowerCase().includes(search) ||
      data.phone?.toLowerCase().includes(search) ||
      data.email?.toLowerCase().includes(search)
    );
  });

  const handleView = (members) => {
    setViewMember(members);
    setViewModal(true);
    console.log(members);
  };

  const closeViewModal = () => {
    setViewModal(false);
    setViewMember(null);
  };

  const handleEdit = (data) => {
    console.log(data);
    setmember(data);
    setShowModal(true);
  };

  const { https } = AuthUser();

  const handleDelete = async (id) => {
    await https
      .delete(`/member/delete/${id}`)
      .then(() => {
        setIsRefresh(isRefersh + 1);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleSave = () => {
    setShowModal(false);
  };

  const { http } = AuthUser();

  const getmembers = async () => {
    await http
      .get("/member/list")
      .then((res) => {
        setMembers(res.data);
      })
      .catch((err) => {
        console.log(err);
        console.log("Error in members");
      });
  };

  useEffect(() => {
    getmembers();
  }, [isRefersh]);

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-full">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        {/* Search */}
        <div className="relative w-full sm:w-80 lg:w-96">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search members by name, ID, phone or email..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all duration-200"
          />
        </div>

        {/* Add Member */}
        <button
          onClick={() => {
            setShowModal(true);
            setmember({});
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 flex-shrink-0"
        >
          <FaPlus className="text-sm" />
          Add Member
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <div className="max-h-[570px] overflow-y-auto">
            <table className="w-full table-fixed">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/95 border-b border-slate-200">
                  <th className="w-[12%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Member ID
                  </th>
                  <th className="w-[8%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Photo
                  </th>
                  <th className="w-[17%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Full Name
                  </th>
                  <th className="w-[13%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="w-[25%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="w-[12%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="w-[8%] py-4 px-4 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="w-[12%] py-4 px-4 text-center text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filterdMembers.length > 0 ? (
                  filterdMembers.map((data, key) => (
                    <tr
                      key={key}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-4 text-sm font-medium text-slate-700 truncate">
                        {data.membership_id}
                      </td>
                      <td className="py-3.5 px-4">
                        <img
                          src={IMG_URL + "/" + data.profile_image}
                          alt={data.first_name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-slate-200"
                        />
                      </td>
                      <td className="py-3.5 px-4 text-sm font-medium text-slate-700 truncate">
                        {data.first_name} {data.last_name}
                      </td>
                      <td className="py-3.5 px-4 text-sm text-slate-600 truncate">
                        {data.phone}
                      </td>
                      <td className="py-3.5 px-4 text-sm text-slate-600 truncate">
                        {data.email}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                          {data.membership_plan_id}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                            data.membership_status?.toLowerCase() === "active"
                              ? "bg-green-100 text-green-700"
                              : data.membership_status?.toLowerCase() === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : data.membership_status?.toLowerCase() === "expired"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {data.membership_status}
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
                            onClick={() => handleDelete(data._id)}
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
                    <td colSpan="8" className="py-16 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="text-6xl mb-4">👥</div>
                        <p className="text-base font-medium text-slate-600">
                          {searchTerm ? "No members found" : "No members added yet"}
                        </p>
                        <p className="text-sm text-slate-400 mt-1">
                          {searchTerm
                            ? `No results for "${searchTerm}"`
                            : "Start by adding your first member"}
                        </p>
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
            {filterdMembers.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {filterdMembers.map((data, key) => (
                  <div key={key} className="p-4 hover:bg-slate-50/70 transition-colors duration-150">
                    <div className="flex items-start gap-3">
                      <img
                        src={IMG_URL + "/" + data.profile_image}
                        alt={data.first_name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-slate-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-base font-semibold text-slate-800 truncate">
                            {data.first_name} {data.last_name}
                          </p>
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold capitalize flex-shrink-0 ml-2 ${
                              data.membership_status?.toLowerCase() === "active"
                                ? "bg-green-100 text-green-700"
                                : data.membership_status?.toLowerCase() === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : data.membership_status?.toLowerCase() === "expired"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {data.membership_status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
                          <div>
                            <span className="text-slate-400">ID:</span>
                            <span className="text-slate-600 ml-1">{data.membership_id}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Plan:</span>
                            <span className="text-slate-600 ml-1">{data.membership_plan_id}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Phone:</span>
                            <span className="text-slate-600 ml-1">{data.phone}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Gender:</span>
                            <span className="text-slate-600 ml-1 capitalize">{data.gender}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-slate-400">Email:</span>
                            <span className="text-slate-600 ml-1 truncate">{data.email}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Join:</span>
                            <span className="text-slate-600 ml-1">{data.join_date}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Expiry:</span>
                            <span className="text-slate-600 ml-1">{data.membership_end_date}</span>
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
                            onClick={() => handleDelete(data._id)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200"
                          >
                            <FaTrash size={13} /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="text-6xl mb-4">👥</div>
                  <p className="text-base font-medium text-slate-600">
                    {searchTerm ? "No members found" : "No members added yet"}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    {searchTerm ? `No results for "${searchTerm}"` : "Start by adding your first member"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Addmembermodel
        showModal={showModal}
        setShowModal={setShowModal}
        handleSave={handleSave}
        isRefersh={isRefersh}
        setIsRefresh={setIsRefresh}
        member={member}
        setmember={setmember}
      />

      <ViewMembermodel
        viewModal={viewModal}
        viewMember={viewMember}
        closeViewModal={closeViewModal}
      />
    </div>
  );
}

export default Members;
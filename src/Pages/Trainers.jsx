import { useEffect, useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaUserTie,
  FaEye,
} from "react-icons/fa";
import AuthUser from "../Auth/AuthUser";
import ViewTrainersModel from "./ViewTrainersModel";
import AddTrainerModel from "./AddTrainerModel";
import { IMG_URL } from "../Helper/url_helper";



function Trainers() {

  const [search, setSearch] = useState("");   





  const [isRefersh, setIsRefresh] = useState(0);









  const [editTrainer, setedittrainer] = useState(null)


  const [viewModal, setViewModal] = useState(false);
  const [viewTrainer, setViewTrainer] = useState(null);



  const handleView = (trainer) => {
    setViewTrainer(trainer);
    setViewModal(true);
  };


  const closeViewModal = () => {

    setViewTrainer(null);
  };



  const [showModal, setShowModal] = useState(false);


  const handleAdd = () => {
    setShowModal(true);
    setedittrainer(null);
  };

  const closeAddModal = () => {
    setShowModal(false);
  };


  const { https } = AuthUser()

  const handleDelete = (id) => {

    https.delete(`/trainer/delete/${id}`)

      .then((res) => {

        console.log(res.data)
        setIsRefresh(isRefersh + 1)

      })
      .catch((err) => {
        console.log(err);
      })

  }




  const handleEdit = (trainer) => {

    setedittrainer(trainer)
    setShowModal(true);




  }




  const [trainers, settrainers] = useState([])

  const { http } = AuthUser()

  const gettrainer = async () => {

    http.get("/trainer/list")

      .then((res) => {
        settrainers(res.data);

       
        console.log("Iam in action");
       
      }).catch((err) => {
        console.log(err);

        console.log("Error in trainers");

      })


  }
  useEffect(() => {
    gettrainer()
  }, [isRefersh])


  const filteredTrainer = trainers.filter((data) =>
    `${data.first_name} ${data.last_name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );



  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Trainers
          </h2>
          <p className="text-gray-500 text-sm">
            Manage all gym trainers
          </p>
        </div>

        <button onClick={handleAdd} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <FaPlus />
          Add Trainer
        </button>
      </div>

      {/* Search */}
      <div className="relative w-80">
        <FaSearch className="absolute left-3 top-3 text-gray-400" />               

        <input
          type="text"
          placeholder="Search Trainer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg py-2 pl-10 pr-3 outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Trainer</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Specialization</th>
              <th className="px-4 py-3 text-left">Experience</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>


          <tbody>
            {filteredTrainer.length > 0 ? (
              filteredTrainer.map((data) => (
                <tr key={data._id} className="border-t hover:bg-gray-50">
                  {/* Trainer */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center">

                        <img src={IMG_URL + "/" + data.profile_image} alt="Profile" className="w-full h-full object-cover rounded-full" />

                      </div>

                      <span className="font-medium">
                        {data.first_name} {data.last_name}
                      </span>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="px-4 py-3">
                    {data.phone}
                  </td>

                  {/* Specialization */}
                  <td className="px-4 py-3">
                    {data.specialization}
                  </td>

                  {/* Experience */}
                  <td className="px-4 py-3">
                    {data.experience_years} Years
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${data.is_active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                        }`}
                    >
                      {data.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-4">
                      <button onClick={() => handleView(data)} className="text-green-600 hover:text-green-800">
                        <FaEye size={18} />
                      </button>

                      <button
                        onClick={() => handleEdit(data)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaEdit size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(data._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FaTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No Trainers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      <AddTrainerModel
        showModal={showModal}
        setShowModal={setShowModal}
        closeAddModal={closeAddModal}
        isRefersh={isRefersh}
        setIsRefresh={setIsRefresh}
        editTrainer={editTrainer}
        setedittrainer={setedittrainer}
      />


      <ViewTrainersModel

        closeViewModal={closeViewModal}
        viewModal={viewModal}
        viewTrainer={viewTrainer}
        setViewModal={setViewModal}
      />


    </div>
  );
}

export default Trainers;
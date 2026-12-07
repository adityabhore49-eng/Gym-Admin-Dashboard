import { useEffect, useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaDumbbell,
  FaEye
} from "react-icons/fa";
import Addclassesmodel from "./Addclassesmodel";
import AuthUser from "../Auth/AuthUser";
import ViewClassmodel from "./ViewClassmodel";



function Classes() {

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  
  const [showview, setshowview] = useState(false);

  const [viewclass,setviewclass]=useState(null)

  const [adddata, setadddata] = useState({
          trainer_id: "",
          class_name: "",
          class_code: "",
          description: "",
          class_type: "",
          difficulty_level: "",
          location: "",
          day_of_week: "",
          start_time: "",
          end_time: "",
          duration_minutes: "",
          max_capacity: "",
          is_recurring: false,
          is_active: false,
          equipment_needed: "",
          age_restriction: "",
          additional_notes: ""
      })




  const handleAdd = () => {
    setShowModal(true);
    setadddata({})
  };

  
   const handleView = (classes) =>{

    setviewclass(classes)

    setshowview(true)

   }


  const  handleEdit = (data) =>{

    setadddata(data)

    setShowModal(true)

   }



  

  const [IsRefresh, setIsRefresh] = useState(0)

  const [classes, setclasses] = useState([])


  const { http } = AuthUser()

  const getclasses = async () => {

   await http.get("/classes/list")

      .then((res) => {
        setclasses(res.data)

      }).catch((err) => {
        console.log(err)
        console.log("Error in members")
      })


  }


  const handleDelete = (id) => {
    http.delete(`/classes/delete/${id}`)
    setIsRefresh(IsRefresh + 1)
  }


  useEffect(() => {
    getclasses()
  }, [IsRefresh])


  return (
    <div className="space-y-6"><div className="bg-white rounded-xl shadow-sm overflow-x-auto">

      <div className="flex justify-between items-center mb-5">

        <div>

          <h2 className="text-2xl font-bold">
            Gym Classes
          </h2>

          <p className="text-gray-500">
            Manage all gym classes
          </p>

        </div>

        <button
          onClick={handleAdd}
          className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <FaPlus />
          Add Class
        </button>

      </div>

      <table className="w-full">

        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-4">Class Name</th>
            <th className="text-left p-4">Trainer</th>
            <th className="text-left p-4">Class Type</th>
            <th className="text-left p-4">Time</th>
            <th className="text-left p-4">Status</th>
            <th className="text-center pe-14">Action</th>
          </tr>
        </thead>
        <tbody>
          {classes.length > 0 ? (
            classes.map((data) => (
              <tr key={data._id} className="border-b hover:bg-gray-50">

                <td className="p-4 font-semibold flex items-center gap-2">
                  <FaDumbbell className="text-primary" />
                  {data.class_name}
                </td>

                <td className="p-4">
                  {data.trainer_id}
                </td>

                <td className="p-4">
                  {data.class_type}
                </td>

                <td className="p-4">
                  {data.start_time} - {data.end_time}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${data.is_active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                      }`}
                  >
                    {data.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="ps-20">
                  <div className="flex items-center gap-5">

                    <button
                      onClick={()=>handleView(data)}
                      className="bg-green-100 text-green-600 p-2 rounded-lg hover:bg-green-600 hover:text-white transition"
                    >
                      <FaEye />
                    </button>

                    <button
                      onClick={() => handleEdit(data)}
                      className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(data._id)}
                      className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition"
                    >
                      <FaTrash />
                    </button>

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center py-6 text-gray-500">
                No Classes Found
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>


      <Addclassesmodel


        showModal={showModal}
        setShowModal={setShowModal}
        IsRefresh={IsRefresh}
        setIsRefresh={setIsRefresh}
        adddata={adddata}
        setadddata={setadddata}


      />


      <ViewClassmodel
      

      showview={showview}
      setshowview={setshowview}
      viewclass={viewclass}
      
      
      
      />


    </div>
  );
}

export default Classes;
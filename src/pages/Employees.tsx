import React, { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import axios from "axios";

const mockEmployees = [
  {
    id: 1,
    name: "Alice Smith",
    email: "alice@example.com",
    role: "HR Manager",
    status: "Active",
    contact:"",
    joiningDate:""
  },
  {
    id: 2,
    name: "Bob Jones",
    email: "bob@example.com",
    role: "Recruiter",
    status: "Active",
  },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "Recruiter",
    status: "Inactive",
  },
];


const Employees: React.FC = () => {
  const [empFormData, setEmpFormData] = useState({
    name: "",
    email: "",
    password:"",
    contact:"",
    role: "",
    status: "Inactive",
    joiningDate:""
  });
  const [employees, setEmployee] = useState(mockEmployees);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password:"",
    contact:"",
    role: "",
    status: "",
    joiningDate:""
  });

  const filteredEmployees = employees.filter(
    (emp) =>
      emp?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp?.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  //fetch data
  useEffect(() => {
    (async () => {
      const data = await axios.get("http://localhost:4001/employee");

      if (data.status) {
        setEmployee(data.data);
      } else {
        console.log("Not found");
      }
    })();
  }, []);
  //editing data while
  useEffect(() => {
    if (editingEmployee) {
      setEmpFormData(editingEmployee);
    }
  }, [editingEmployee]);

  const getData = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.currentTarget;
    setEmpFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((pre) => ({ ...pre, [name]: "" }));
  };

  const validateForm = () => {
    let newErrors = {
      name: "",
      email: "",
      password:"",
      contact:"",
      role: "",
      status: "",
      joiningDate:""
    };
    let isValid = true;
    if (!empFormData.name) {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (empFormData.name.trim().length < 3) {
      newErrors.name = "Minimun 3 characters required";
      isValid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!empFormData.email) {
      newErrors.email = "Email is required";
      isValid = false
    } else if (!emailRegex.test(empFormData.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    const emailExits = employees.some(
      (emp) =>
        emp.email.toLocaleLowerCase() ===
          empFormData.email.toLocaleLowerCase() &&
        emp.id !== editingEmployee?.id,
    );
    if (emailExits) {
      newErrors.email = "Email already exists";
      isValid = false;
    }
    if (!empFormData.role) {
      newErrors.role = "Role is required";
      isValid = false;
    }
    if (!empFormData.status) {
      newErrors.status = "Status is required";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("Form submiited",empFormData)
    e.preventDefault();
   const isValid = validateForm();
    if (!isValid) return;
   try{
    setLoading(true);
    if(editingEmployee){
      console.log(editingEmployee)
       const res = await axios.put(
      `http://localhost:4001/employee/${editingEmployee.id}`,
      empFormData,
    )
    console.log(res.data,editingEmployee)

     setEmployee((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id
            ? res.data
            : emp
        )
      );
      setEmpFormData({
      name: '',
      email: '',
      password:'',
      contact:'',
      role: 'Recruiter',
      status: 'Active',
      joiningDate:""
    });

      alert('Employee updated successfully');
      setShowModal(false);
  }else{
     const res = await axios.post(
          "http://localhost:4001/employee",
          empFormData,
        );
        console.log(res)
        if(res.status === 201){
        setEmployee((pre)=>[...pre,res.data])
        }
       setEmpFormData({
      name: '',
      email: '',
      password:"",
      contact:'',
      role: 'Recruiter',
      status: 'Active',
      joiningDate:""
    });
    setEditingEmployee(null);
    setShowModal(false)
  }

   }catch(error){
   console.log(error);
    alert('Something went wrong');
   }
   finally{
    setLoading(false)
   }
   
  };
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this employee?")
    if (!confirmDelete) return;
    try{
 const res = await axios.delete(`http://localhost:4001/employee/${id}`);
    if (res.status === 200) {
      alert('Employee deleted successfully');
      setEmployee((v) => v.filter((val) => val.id !== id));
    }
    }catch(error){
      console.log(error)
      alert("Something went wrong")
    }
  
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Employee Management</h2>
          <p>Manage your HR team members</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingEmployee(null);
            setShowModal(true);
          }}
        >
          <Plus size={18} /> Add Employee
        </button>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <div
            className="input-group"
            style={{
              marginBottom: 0,
              width: "300px",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Search
              size={18}
              style={{
                color: "var(--text-muted)",
                position: "absolute",
                marginLeft: "10px",
              }}
            />
            <input
              type="text"
              className="input-field w-full"
              placeholder="Search employees..."
              style={{ paddingLeft: "35px" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Contact</th>
                <th>Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td style={{ fontWeight: 500 }}>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                  <td>
                    <span
                      className={`badge ${emp.status === "Active" ? "badge-success" : "badge-warning"}`}
                    >
                      {emp.status}
                    </span>
                  </td>
                 
                  <td> {emp.contact}</td>
                  <td>
                   {emp.joiningDate? new Date(emp.joiningDate).toLocaleDateString("en-GB"):"-"}
                   </td>
                 
                   {/* <td>{emp.joiningDate}</td> */}
                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: "0.4rem" }}
                        onClick={() => {
                          setEditingEmployee(emp);
                          setShowModal(true);
                        }}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ padding: "0.4rem" }}
                        onClick={() => handleDelete(emp.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center"
                    style={{ padding: "2rem" }}
                  >
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingEmployee ? "Edit Employee" : "Add New Employee"}</h3>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="input-field"
                    required
                    value={empFormData.name}
                    name="name"
                    onChange={getData}
                  />
                  {errors.name && (
                    <small style={{ color: "red" }}>{errors.name}</small>
                  )}
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    className="input-field"
                    required
                    value={empFormData?.email}
                    name="email"
                    onChange={(e) => getData(e)}
                  />
                  {errors.email && (<small style={{color:"red"}}>{errors.email}</small>)}
                </div>
                 <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    className="input-field"
                    required
                    value={empFormData?.password}
                    name="password"
                    onChange={(e) => getData(e)}
                  />
                  {/* {errors.email && (<small style={{color:"red"}}>{errors.password}</small>)} */}
                </div>
                 <div className="input-group">
                  <label>Contact</label>
                  <input
                    type="text"
                    className="input-field"
                    required
                    value={empFormData?.contact}
                    name="contact"
                    onChange={(e) => getData(e)}
                  />
                  {/* {errors.email && (<small style={{color:"red"}}>{errors.}</small>)} */}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label>Role</label>
                    <select
                      className="input-field"
                      required
                      value={empFormData?.role || "Recruiter"}
                      name="role"
                      onChange={(e) => getData(e)}
                    >
                      <option value="HR Manager">HR Manager</option>
                      <option value="Recruiter">Recruiter</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Status</label>
                    <select
                      className="input-field"
                      required
                      value={empFormData?.status || "Active"}
                      name="status"
                      onChange={(e) => getData(e)}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                 <div className="input-group">
                  <label>Joining Date</label>
                  <input
                    type="Date"
                    className="input-field"
                    required
                    value={empFormData?.joiningDate}
                    name="joiningDate"
                    onChange={(e) => getData(e)}
                  />
                  {/* {errors.email && (<small style={{color:"red"}}>{errors.}</small>)} */}
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                 disabled={loading}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;

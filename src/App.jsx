import React, { useState } from "react";
import "./App.css";

function App() {

  const [employees, setEmployees] = useState([
    {
      id:"EMP101",
      name:"Priya",
      department:"IT",
      experience:"Fresher",
      attendance:"Present",
      salary:25000,
      status:"Active",
      performance:"Excellent",
      joiningDate:"2026-01-10"
    },
    {
      id:"EMP102",
      name:"Arun",
      department:"HR",
      experience:"2 Years",
      attendance:"Absent",
      salary:30000,
      status:"On Leave",
      performance:"Good",
      joiningDate:"2025-06-15"
    }
  ]);


  const [form,setForm]=useState({
    name:"",
    department:"IT",
    experience:"Fresher",
    attendance:"Present",
    salary:"",
    status:"Active",
    performance:"Good",
    joiningDate:""
  });


  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const [profile,setProfile]=useState(null);
  const [login,setLogin]=useState(false);

const [username,setUsername]=useState("");



  const addEmployee=()=>{

    if(form.name==="" || form.salary===""){
      alert("Fill Name and Salary");
      return;
    }


    const newEmployee={

      id:"EMP"+(employees.length+103),

      ...form

    };


    setEmployees([...employees,newEmployee]);


    setForm({
      name:"",
      department:"IT",
      experience:"Fresher",
      attendance:"Present",
      salary:"",
      status:"Active",
      performance:"Good",
      joiningDate:""
    });

  };



  const deleteEmployee=(id)=>{

    setEmployees(
      employees.filter(emp=>emp.id!==id)
    );

  };



  const filteredEmployees=employees.filter(emp=>{

    return(
      emp.name.toLowerCase()
      .includes(search.toLowerCase())
      &&
      (filter==="All" || emp.department===filter)
    );

  });
  if(!login){

return(

<div className="login">

<h1>Employee Login</h1>

<input
placeholder="Enter Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>


<button
onClick={()=>{

if(username!=="")
setLogin(true);

}}
>
Login
</button>


</div>

)

}



  return(

    <div className="container">
      <nav className="navbar">

<h2>EMS</h2>

<div>
<button>Dashboard</button>
<button>Employees</button>
<button>Reports</button>
</div>

</nav>


      <h1>Employee Management Dashboard</h1>


      <div className="cards">


        <div className="card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>


        <div className="card">
          <h3>Present Today</h3>
          <h2>
          {employees.filter(e=>e.attendance==="Present").length}
          </h2>
        </div>


        <div className="card">
          <h3>On Leave</h3>
          <h2>
          {employees.filter(e=>e.status==="On Leave").length}
          </h2>
        </div>


        <div className="card">
          <h3>Active</h3>
          <h2>
          {employees.filter(e=>e.status==="Active").length}
          </h2>
        </div>


      </div>




      <div className="form">


        <input
        placeholder="Employee Name"
        value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})}
        />


        <select
        value={form.department}
        onChange={(e)=>setForm({...form,department:e.target.value})}
        >

          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>

        </select>



        <select
        value={form.experience}
        onChange={(e)=>setForm({...form,experience:e.target.value})}
        >

          <option>Fresher</option>
          <option>1-3 Years</option>
          <option>Senior</option>

        </select>



        <input
        type="number"
        placeholder="Salary"
        value={form.salary}
        onChange={(e)=>setForm({...form,salary:e.target.value})}
        />



        <input
        type="date"
        value={form.joiningDate}
        onChange={(e)=>setForm({...form,joiningDate:e.target.value})}
        />



        <button onClick={addEmployee}>
          Add Employee
        </button>


      </div>





      <div className="filter">


        <input
        placeholder="Search Employee"
        onChange={(e)=>setSearch(e.target.value)}
        />


        <select
        onChange={(e)=>setFilter(e.target.value)}
        >

          <option>All</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>

        </select>


      </div>





      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Experience</th>
            <th>Attendance</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>



        <tbody>
          {
filteredEmployees.length===0 &&

<tr>

<td colSpan="8">

<h3>No Employees Found</h3>

</td>

</tr>

}


        {
          filteredEmployees.map(emp=>(

            <tr key={emp.id}>

              <td>{emp.id}</td>

              <td>{emp.name}</td>

              <td>{emp.department}</td>

              <td>{emp.experience}</td>

              <td>{emp.attendance}</td>

              <td>₹{emp.salary}</td>

              <td>

<span className={
emp.status==="Active"
?
"status active"
:
"status leave"
}>

{emp.status}

</span>

</td>


              <td>

                <button onClick={()=>setProfile(emp)}>
                  View
                </button>


                <button
                className="delete"
                onClick={()=>deleteEmployee(emp.id)}
                >
                  Delete
                </button>

              </td>


            </tr>

          ))
        }


        </tbody>


      </table>
{
  profile &&

  <div className="popup">

    <div className="profile">

      <h2>Employee Profile</h2>


      <div className="profile-card">

        <h3>{profile.name}</h3>


        <p>
          Employee ID : {profile.id}
        </p>


        <p>
          Department : {profile.department}
        </p>


        <p>
          Experience : {profile.experience}
        </p>


        <p>
          Attendance : {profile.attendance}
        </p>


        <p>
          Performance : ⭐ {profile.performance}
        </p>


        <p>
          Salary : ₹{profile.salary}
        </p>


        <p>
          Joining Date : {profile.joiningDate}
        </p>


        <span 
        className={
          profile.status==="Active"
          ?
          "status active"
          :
          "status leave"
        }
        >

          {profile.status}

        </span>


      </div>



      <button 
      onClick={()=>setProfile(null)}
      >

        Close

      </button>


    </div>


  </div>
}



</div>

);

}


export default App;
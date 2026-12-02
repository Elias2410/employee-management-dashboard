import { useState } from "react";

function EmployeeList() {

    let [employees, setEmployees] = useState(
        [
            { id: 1, name: "Ahmed", department: "IT", salary: 5000 },
            { id: 2, name: "Sara", department: "HR", salary: 8000 },
            { id: 3, name: "Omar", department: "IT", salary: 6000 },
            { id: 4, name: "Mona", department: "Finance", salary: 10000 },
            { id: 5, name: "Ali", department: "IT", salary: 4000 }
        ]
    )

    let [name, setName] = useState("")
    let [department, setDepartment] = useState("")
    let [salary, setSalary] = useState("")
    let [empids, setEmpids] = useState([])
    let [searchTerm, setSearchTerm] = useState("")
    let [editingEmployeeId, setEditingEmployeeId] = useState(null)
    let [selectedDepartment, setSelectedDepartment] = useState("All")
    let [salarySort, setSalarySort] = useState("default")

    let handleDelete = (empId)=> (
        setEmployees((prev)=> prev.filter(
            (emp)=> emp.id !== empId
        ))
    )

    let handleSubmit = (event)=> {

        event.preventDefault()

        if (editingEmployeeId === null){
            setEmployees(
                (prev)=> (
                    prev.concat(
                        {
                            id: Math.max(0, ...prev.map(emp => emp.id)) + 1,
                            name,
                            department,
                            salary: Number(salary)
                        }
                    )
                )
            )
        } else {
            setEmployees(
                (prev)=> (
                    prev.map(emp => emp.id === editingEmployeeId ?
                        {
                            ...emp,
                            name,
                            department,
                            salary
                        }
                        :
                        emp
                    )
                )
            )
            setEditingEmployeeId(null)
        }

        setName("")
        setDepartment("")
        setSalary("")

    }

    let handleGetIds = ()=> {
        setEmpids(
            (prev) => prev === employees.map(emp => emp.id) ? prev : employees.map(emp => emp.id)
        )
    }

    let filteredEmployees = employees.filter((emp)=>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase())
        &&
        (
           selectedDepartment === "All"
           ||
           emp.department === selectedDepartment
        )
    )

    let sortedEmployees = [...filteredEmployees].sort((a, b)=> {
        if (salarySort === "lowToHigh"){
            return a.salary - b.salary
        }

        if (salarySort === "HighToLow"){
            return b.salary - a.salary
        }

        return 0
    })

    let handleEdit = (empID)=> {

        let selectedEmployee = employees.find(emp => emp.id === empID)

        setName(selectedEmployee.name)

        setDepartment(selectedEmployee.department)

        setSalary(selectedEmployee.salary)

        setEditingEmployeeId(empID)

    }

    return(
        <>

            <form className="search-form" onSubmit={handleSubmit}>

                <div className="search-form-section">
                    <label htmlFor="employee-name">Employee name</label>
                    <input 
                        id="employee-name" 
                        name="employee-name" 
                        type="text"
                        required 
                        placeholder="Enter employee name"
                        value={name}
                        onChange={(e)=> setName(e.target.value)} 
                    />
                </div>
                
                <div className="search-form-section">
                    <label htmlFor="employee-department">Department</label>

                    <select 
                        id="employee-department" 
                        name="employee-department" 
                        required 
                        value={department}
                        onChange={(e)=> setDepartment(e.target.value)}
                    >
                        <option value="" disabled>Select department</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                    </select>
                </div>
                
                <div className="search-form-section">
                    <label htmlFor="employee-salary">Salary</label>
                    <input 
                        id="employee-salary" 
                        name="employee-salary" 
                        type="number"
                        min={1}
                        required 
                        placeholder="Enter salary"
                        value={salary}
                        onChange={(e)=> setSalary(e.target.value)} 
                    />
                </div>
                
                <button className="search-form-submit-button" type="submit">{
                    editingEmployeeId === null ? "Add Employee" : "Edit Employee"
                }</button>

            </form>

            <select 
                value={selectedDepartment}
                onChange={(e)=> setSelectedDepartment(e.target.value)}
            >
                <option value="All">All Departments</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
            </select>

            <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e)=> setSearchTerm(e.target.value)}
            />

            <label htmlFor="sort-by-salary">Sort by Salary</label>
            <select 
                name="sort-by-salary" 
                id="sort-by-salary"
                value={salarySort}
                onChange={(e)=> setSalarySort(e.target.value)}
            >
                <option value="default">Default</option>
                <option value="lowToHigh">Lowest to highest</option>
                <option value="HighToLow">Highest to lowest</option>
            </select>

            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>department</th>
                        <th>salary</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        sortedEmployees.map(
                            emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button onClick={()=> handleDelete(emp.id)}>Delete</button>
                                        <button onClick={()=> handleEdit(emp.id)}>Edit</button>
                                    </td>
                                </tr>
                            )
                        )
                    }
                </tbody>
            </table>
            
            <>
                <h1>Employee IDs are: [{empids}]</h1>
                <button
                    onClick={
                        ()=> handleGetIds()
                    }
                >Get IDs</button>
            </>
            
        </>
    )

}

export default EmployeeList
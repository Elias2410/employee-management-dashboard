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

    let handleDelete = (empId)=> (
        setEmployees((prev)=> prev.filter(
            (emp)=> emp.id !== empId
        ))
    )

    let handleSubmit = (event)=> {

        event.preventDefault()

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
    )

    return(
        <>

            <form onSubmit={handleSubmit}>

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

                <label htmlFor="employee-department">Department</label>
                <input 
                    id="employee-department" 
                    name="employee-department" 
                    type="text"
                    required 
                    placeholder="Enter department"
                    value={department}
                    onChange={(e)=> setDepartment(e.target.value)} 
                />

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

                <button type="submit">+ Add Employee</button>

            </form>

            <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e)=> setSearchTerm(e.target.value)}
            />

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
                        filteredEmployees.map(
                            emp => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button onClick={()=> handleDelete(emp.id)}>Delete</button>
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
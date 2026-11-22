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

    let handleDelete = (empId) => (
        setEmployees((prev)=> prev.filter(
            (emp)=> emp.id !== empId
        ))
    )

    return(
        <>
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
                        employees.map(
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
        </>
    )

}

export default EmployeeList
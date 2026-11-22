import './App.css'
import DashboardHeader from './DashboardHeader.jsx'
import StatCard from './StatCard.jsx'
import EmployeeList from './EmployeeList.jsx'
import Counter from './Counter.jsx'

const statistics = [
    { id: 1, title: "Employees", value: 120, icon: "users" },
    { id: 2, title: "Active", value: 95, icon: "user-check" },
    { id: 3, title: "Inactive", value: 25, icon: "user-x" }
];

function App() {

  return (
    <div className='app'>

      <DashboardHeader 
        title="Dashboard"
        description="Welcome back! Here's your overview."
      />

      <div className='stat-cards'>
        {statistics.map( stat => <StatCard key={stat.id} {...stat} /> )}
      </div>

      <EmployeeList />

      <Counter />

    </div>
  )
}

export default App

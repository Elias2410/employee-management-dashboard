function StatCard({title, value, icon}) {

    return (

        <div className="stat-card">
            <p>{icon}</p>
            <p>{value}</p>
            <p>{title}</p>
        </div>

    )

}

export default StatCard
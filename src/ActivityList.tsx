function ActivityList() {
    const activity1 = ["Coding", "Boksing", "Pogi"];
    const activity2 = ["Networking", "Boksing", "Pogi"];
  return (
     
    <>
      {activity1.map((activity) => (
    <li>{activity}</li>
    ))}
     {activity2.map((activity) => (
    <li>{activity}</li>
    ))}

     
    </>
  )
}

export default ActivityList
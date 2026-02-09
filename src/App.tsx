import './App.css';
import Members1 from './Members1';

const App = () => {
  const members = [
    { 
      name: "Manny Pacquiao",
      course: "BSCS",
      status: "Active",
      email: "editipaklong123@email",
      phone: "123123123", 
      activities: "" 
    },
    {
      name: "Juan Manuel Marquez",
      course: "BSIT",
      status: "Inactive",
      email: "Juan123@email",
      phone: "09090909",
      activities: ""
    },
    {
      name: "Sarah Discaya",
      course: "BSIT",
      status: "Active",
      email: "pogi@email",
      phone: "12341541",
      activities: ""
    }
  ]; 
  return (
    <>
      <h1>University Club Member Dashboard </h1>
      <h2>Member List</h2> 
      <section>
        {members.map((member, index) => ( 
          <Members1
            key={index}
            name={member.name} 
            course={member.course}
            status={member.status}
            email={member.email}
            phone={member.phone}
            activities={member.activities}
          />
        ))}
         
      </section>
     
      
    </>
  );
};

export default App;

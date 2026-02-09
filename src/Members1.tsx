import ActivityList from "./ActivityList";

type MemberProps = {
  name: string;
  course: string;
  status: string;
  email: string;
  phone: string;
  activities: string;
};

const Members1 = ({
  name,
  course,
  status,
  email,
  phone,
  activities,
}: MemberProps) => { 
  return (
    <div className="members1">
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Status:</strong> {status}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
      <p><strong>Activity:</strong> {activities}</p>
      <ActivityList />
      
    </div>
  );
};

export default Members1;

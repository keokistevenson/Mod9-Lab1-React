
import './App.css'
import AlertBox from './components/AlertBox/AlertBox'
import UserProfileCard from './components/UserProfileCard/UserProfileCard'
import type { User } from './types';

function App() {

  const user1: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Senior Software Engineer',
  avatarUrl: 'https://example.com/avatar.jpg'
};

  const user2: User = {
  id: '2',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  role: 'Human Resources Clerk',
  avatarUrl: 'https://example.com/avatar.jpg'
};

  return (
    <>
    <AlertBox
      type="info"
      message="This is an info alert!"
    />

    <AlertBox
      type="error"
      message="This is an error alert!"
      onClose={() => alert("You are closing!")}
    >
      <p>I wanted to use the children part.</p>
    </AlertBox>

    <UserProfileCard
      user={user1}
      showEmail={true}
      showRole={true}
      onEdit={(userId) => alert(`Editing user with ID: ${userId}`)}
    >
      <p>Upcoming 20 year anniversary!</p>
    </UserProfileCard>

    <UserProfileCard
      user={user2}
      showEmail={false}
      showRole={true}
    />


    </>
  )
}

export default App

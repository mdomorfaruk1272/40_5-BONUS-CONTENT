import './App.css'
import {AccessAlarm} from '@mui/icons-material';
import {ThumbUp} from '@mui/icons-material';
import { useEffect, useState } from 'react';
function App() {
  const [likeColor, setLikeColor] = useState('');
  const [users, setUsers] = useState([]);
  const [singleUser, setSingleUser] = useState({});
  const [randomUser, setRandomUser] = useState({});

  useEffect(()=> {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setUsers(data));

    fetch('https://jsonplaceholder.typicode.com/users/1')
    .then(res => res.json())
    .then(data => setSingleUser(data));

    fetch('https://randomuser.me/api/?results=1')
    .then(res => res.json())
    .then(data => setRandomUser(data.results[0]));
  }, [])

  return (
    <>
    <AccessAlarm />
    <ThumbUp onClick={() => setLikeColor(likeColor ? '' : 'primary')} style={{color: ''}} color={likeColor} />
    <h1>Single User: {singleUser.name}</h1>
    {/* <h2>Random User: {randomUser.name && randomUser.name.title}</h2> */}
    <h2>Random User: {randomUser.name?.title}</h2>
    {
      users.map(user => <li key={user.id}>{user.name}</li>)
    }
    </>
  )
}

export default App

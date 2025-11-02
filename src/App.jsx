import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {AccessAlarm} from '@mui/icons-material';
import {ThumbUp} from '@mui/icons-material';
import { useState } from 'react';
function App() {
  const [likeColor, setLikeColor] = useState('');

  const handleLike = () => {
    // const color = likeColor ? '': 'primary';
    // setLikeColor(likeColor ? '' : 'primary');
  }

  return (
    <>
    <AccessAlarm />
    <ThumbUp onClick={() => setLikeColor(likeColor ? '' : 'primary')} style={{color: ''}} color={likeColor} />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
    </>
  )
}

export default App

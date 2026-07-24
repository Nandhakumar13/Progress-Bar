import { useState,useEffect } from 'react';
import './App.css'
import ProgressBar from './Components/ProgressBar';

function App() {

  const [progressVal,setProgressVal] = useState(80);

 

  return (
    <> 
      <div className="container">
        <ProgressBar value={progressVal}></ProgressBar>
      </div>
    </>
  )
}

export default App

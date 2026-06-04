
import './App.css';
import axios from "axios";
import { useEffect } from 'react';

function App() {



  //runs when we refresh or in a state(inside the brackets)
  useEffect(()=>{

    axios.get("http://localhost:3001/posts").then((response)=>{
      console.log(response);
      
    })


  },[])
  return (
    <div className="App">

    </div>
  );
}

export default App;

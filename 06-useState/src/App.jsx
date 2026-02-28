import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)
  
  function increaseNum(){
   setNum(num+1)
  }
  function decreaseNum(){
  setNum(num-1)
  }
  function increaseFive(){
    setNum(num+5)
  }
  function reset(){
    setNum(0)
  }

  return (
    <div>
      <h4>A Simple Counter</h4>
      <div id='container'>
        
        <h1>{num}</h1>

      <div className='buttons'>

      <button onClick={increaseNum}>Increase</button>
      <button onClick={increaseFive}>Add 5</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={reset}>Reset</button>
      
      </div>
      </div>

    </div>
  )
}

export default App
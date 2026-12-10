import React from 'react'

function App() {
  function btnclicked(){
    console.log("button is clicked")
  }
  return (
    <div>
      <button onClick={btnclicked} >click Here</button>
    </div>
  )
}

export default App

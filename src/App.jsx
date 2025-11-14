import { useState } from 'react'
import { ConsoleHelloWorld } from '../HelloWorld/hello'
import { HelloWorld } from '../HelloWorld/htmlElement'

function App() {
  const [text,setText]=useState(false)
  const handleClick=()=>{
    ConsoleHelloWorld()
    setText(!text)
  }
  const RenderText=()=>{
    if(text){
      return <HelloWorld></HelloWorld>
    }
  }
  return (
    <>
      <button onClick={handleClick}>Show hello world</button>
      {RenderText()}
    </>
  )
}
export default App
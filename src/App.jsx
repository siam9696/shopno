import { useState } from 'react'
import Five from './Page/Five'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Five />
    </>
  )
}

export default App

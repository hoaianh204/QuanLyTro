import { useState } from 'react'
import Sidebar from "./components/ui/sidebar";


function App() {
  const [count, setCount] = useState(0)

  return (
      <div className="flex h-screen">
      <Sidebar />
      </div>
  )
}

export default App

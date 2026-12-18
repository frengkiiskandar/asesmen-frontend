import './App.css'
import PublicLayout from './layout/PublicLayout'
import Home from './pages/public/Home'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router'

function App() {

  return (
    <>
    <RouterProvider router={router} /> 
    </>
  )
}

export default App

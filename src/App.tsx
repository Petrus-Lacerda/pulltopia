import "./global.scss"
import { Route, Routes } from 'react-router'
import Homepage from './pages/Homepage/Homepage'
import Header from './componenets/Header/Header'
import UserPanel from "./componenets/UserPanel/UserPanel"
import Collection from "./pages/Collection/Collection"

function App() {
  return (
    <>
      <Header />
      <div className='main-content'>
        <UserPanel />
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/collection' element={<Collection />} />
        </Routes>
      </div>
    </>
  )
}

export default App

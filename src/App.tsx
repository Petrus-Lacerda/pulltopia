import "./global.scss"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Homepage from './pages/Homepage/Homepage'
import Header from './componenets/Header/Header'
import Collection from "./pages/Collection/Collection"

function App() {

  let pageURL = useLocation()
  let background = ""

  if (pageURL.pathname.includes("homepage")) {
    background = "homepage"
  }
  if (pageURL.pathname.includes("packs")) {
    background = "packs"
  }
  if (pageURL.pathname.includes("shop")) {
    background = "shop"
  }
  if (pageURL.pathname.includes("collection")) {
    background = "collection"
  }


  return (
    <>
      <Header />
      <div className='main-content '>
        {/* Paper style */}
        < div className={"paper " + background}>
          <div className="holes">
            <div className="hole"></div>
            <div className="hole"></div>
            <div className="hole"></div>
          </div>
          <div className="lines">
            {Array.from({ length: 12 }, (_) => (
              <div className="line"></div>
            ))}
          </div>
        </div>
        {/* Routes */}
        <Routes>
          <Route path='/' element={<Navigate to="/homepage" replace />} />
          <Route path='/homepage' element={<Homepage />} />
          <Route path='/collection' element={<Collection />} />
        </Routes>
      </div>
    </>
  )
}

export default App

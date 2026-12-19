import './App.css'
import Header from './components/Header';
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import View from './pages/View';
import Footer from './components/Footer';


// Check whether the user is logged in
function ProtectedRoute({children}) {

  const session = JSON.parse(localStorage.getItem("session"));

  return session?.[0]?.user_id != null
    ? children
    : <Navigate to="/login" replace />;
}


function App() {

  return (
    <>
      <BrowserRouter>

        {/* Responsive main layout */}
        <div style={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box"
        }}>

          <Header/>

          {/* Responsive page content layout */}
          <main style={{
            flex: 1,
            width: "100%",
            minWidth: 0,
            display: "flex",
            flexDirection: "column"
          }}>

            <Routes>

              <Route path='/' element={<Home/>}/>

              <Route path='/register' element={<Register/>}/>

              <Route path='/login' element={<Login/>}/>

              <Route path='/shop' element={
                <ProtectedRoute>
                  <Shop/>
                </ProtectedRoute>
              }/>

              <Route path='/view/:id' element={
                <ProtectedRoute>
                  <View/>
                </ProtectedRoute>
              }/>

              <Route path='/cart' element={
                <ProtectedRoute>
                  <Cart/>
                </ProtectedRoute>
              }/>

            </Routes>

          </main>

          <Footer/>

        </div>

      </BrowserRouter>
    </>
  )
}

export default App;
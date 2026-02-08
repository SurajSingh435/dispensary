import {useState} from 'react'
import './App.css'
import { Route,Routes,Navigate } from 'react-router-dom'  // used to navigate from one page to another.
import Header from './components/Header/header'
import Home from './pages/Home/home'
import Footer from './components/Footer/footer'
import Login from './pages/Login/login'
import StockView from './pages/StockView/stockView'
import AdminDashboard from './pages/Admin/Dashboard/adminDashboard'
import RegisterStudent from './pages/Admin/RagisterStudent/registerStudent'
import ManageMedicine from './pages/Admin/ManageMedicine/manageMedicine'
import Record from './pages/Admin/Record/record'
import Facility from './pages/Admin/Facility/facility'
import NearByHospital from './pages/Admin/NearByHospital/nearByHospital'
import AdminGallery from './pages/Admin/Gallery/adminGallery'
import StudentDashboard from './pages/Student/studentDashboard'
import GlobalLoader from './components/GlobalLoader/globalLoader'

function App() {

  // useState to handel Loader(show & hide).
  const [loader,setLoader] = useState(false)
  const showLoader = ()=>{
    setLoader(true);
  }
  const hideLoader = ()=>{
    setLoader(false);
  }

  
  // to handle login & logout show on navbar
  const [isLogin,setIsLogin] = useState(localStorage.getItem("isLogin"))
  const handleLogin=(value)=>{
    setIsLogin(value);
  }


  // 
  let role = localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo")).role:null;
  let id = localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo"))._id:null;
  

  return (
    <div className='App'>
      <Header isLogin={isLogin} handleLogin={handleLogin} showLoader={showLoader} hideLoader={hideLoader}/> {/* header section common rhega har page p nd jo banner h nit uk ka usme conditional rendering laga di.*/}
      <Routes>
        <Route path='/' element={<Home showLoader={showLoader} hideLoader={hideLoader}/>} />
        <Route path='/login' element={isLogin?role==="student"?<Navigate to={`/student/${id}`}/>:<Navigate to={`/admin/dashboard`}/>: <Login  handleLogin={handleLogin} showLoader={showLoader} hideLoader={hideLoader}/>} />
        <Route path='/stockView' element={<StockView showLoader={showLoader} hideLoader={hideLoader}/>} />
        <Route path='/admin/dashboard' element={isLogin && role!=='student' ?<AdminDashboard showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>} />
        <Route path='/admin/register-student' element={isLogin && role!=='student' ?<RegisterStudent showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>}/>
        <Route path='/admin/manage-medicine' element={isLogin && role!=='student' ?<ManageMedicine showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>}/>
        <Route path='/admin/record' element={isLogin && role!=='student' ?<Record showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>}/>
        <Route path='/admin/facility' element={isLogin && role!=='student' ?<Facility showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>}/>
        <Route path='/admin/near-by-hospital' element={isLogin && role!=='student' ?<NearByHospital showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>}/>
        <Route path='/admin/gallary' element={isLogin && role!=='student' ?<AdminGallery showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>} />
        <Route path='student/:id' element={isLogin && role==='student' ?<StudentDashboard showLoader={showLoader} hideLoader={hideLoader}/>:<Navigate to={"/"}/>} />
      </Routes>
      <Footer/>
      {/* add global loader. */}
      {
        loader && <GlobalLoader/>
      }
    </div>
  )
}

export default App
import {useState} from 'react'
import './home.css'
import HomeIcon from '@mui/icons-material/Home';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import HotelIcon from '@mui/icons-material/Hotel';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import CollectionsIcon from '@mui/icons-material/Collections';
import AboutUs from '../../components/AboutUs/aboutUs';
import NearByHospitals from '../../components/NearByHospitals/nearByHospitals';
import Gallary from '../../components/Gallary/gallary';
import Staff from '../../components/Staff/staff';
import Facilities from '../../components/Facilities/facilities';
import { Link } from 'react-router-dom';

const Home = (props) => {
    const [page,setpage] = useState("About Us");
    let [rightSideHeader,setRightSideHeader] = useState("About Us");

    const handleChangeTab = (pagename)=>{
        setpage(pagename);
        switch(pagename){
            case "About":
                setRightSideHeader("About Us");
                setpage("About Us")
                break;
            case "Staff":
                setRightSideHeader("Our Staff");
                setpage("Staff")
                break;
            case "Facilities":
                setRightSideHeader("Facilities");
                setpage("Facilities")
                break;
            case "Near By Hospitals":
                setRightSideHeader("Near By Hospitals");
                setpage("Near By Hospitals")
                break;
            case "Gallary":
                setRightSideHeader("Gallary");
                setpage("Gallary")
                break;
        }
    }

    const getComponent = ()=>{
        switch(page){
            case "About Us":
                return <AboutUs/>
            case "Staff":
                return <Staff showLoader={props.showLoader} hideLoader={props.hideLoader}/>
            case "Facilities":
                return <Facilities showLoader={props.showLoader} hideLoader={props.hideLoader}/>
            case "Near By Hospitals":
                return <NearByHospitals showLoader={props.showLoader} hideLoader={props.hideLoader}/>
            case "Gallary":
                return <Gallary showLoader={props.showLoader} hideLoader={props.hideLoader}/>
            default:
                return null;            
        }
    }


    

    // check krnge from datasave into local storage. to know whether this is staff or admin
    let userInfo = localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo")):null;


  return (
    <div className='home'>
        <div className='home-block'>

            <div className='home-left-page'>
                {
                    userInfo && userInfo?.role !=='student' &&  <Link to={'/admin/dashboard'} className={`home-left-option`} >
                        <HomeIcon className='sizeoficon'/> Dashboard
                    </Link>
                }

                {
                    userInfo && userInfo?.role ==='student' &&  <Link to={`/student/${userInfo?._id}`} className={`home-left-option`} >
                        <HomeIcon className='sizeoficon'/> Profile
                    </Link>
                }
                {/* TEMPLATE LITERALS(for conditional stylings)  &&  USE STATE HOOK */}
                <div className={`home-left-option ${page==="About Us"?"active-opt":""}`} onClick={()=>{handleChangeTab("About")}}>
                    <HomeIcon className='sizeoficon'/> About Us
                </div>
                <div className={`home-left-option ${page==="Staff"?"active-opt":""}`} onClick={()=>{handleChangeTab("Staff")}}>
                    <PeopleAltIcon className='sizeoficon'/> Staff
                </div>
                <div className={`home-left-option ${page==="Facilities"?"active-opt":""}`} onClick={()=>{handleChangeTab("Facilities")}}>
                    <HotelIcon className='sizeoficon'/> Facilities
                </div>
                <div className={`home-left-option ${page==="Near By Hospitals"?"active-opt":""}`} onClick={()=>{handleChangeTab("Near By Hospitals")}}>
                    <LocalHospitalIcon className='sizeoficon'/> Nearby Hospitals
                </div>
                <div className={`home-left-option ${page==="Gallary"?"active-opt":""}`} onClick={()=>{handleChangeTab("Gallary")}}>
                    <CollectionsIcon className='sizeoficon'/> Gallary
                </div>
            </div>

            <div className='home-right-page'>
                <div className='home-right-header'>
                    {rightSideHeader}  {/*handles this using state and then dynamically fetch the values.*/}
                </div>
                <div className='home-right-section'>
                    {getComponent()}  {/* dynamically fetch */}
                </div>
            </div>

        </div>

    </div>
  )
}

export default Home

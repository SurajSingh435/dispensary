// rafce

import {useState,useEffect} from 'react'
import './header.css'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link, useLocation,useNavigate} from 'react-router-dom';
import axios from 'axios';
import {toast,ToastContainer} from 'react-toastify'


const Header = (props) => {
    const location = useLocation(); // used for banner.
    // console.log(location) -> it givees object in which the pathname='/. so we used pathname='/' is used for conditional rendering.


    const[eventpopup,setEventpopup] = useState(false); 
    const[helplinepopup,setHelplinepopup] = useState(false);

    const handleOpenpopup = (popup)=>{
        if(popup==='event'){
            setEventpopup(true);
        }
        else{
            setHelplinepopup(true);
        }
    }
    const handleClosedpopup = (popup)=>{
        if(popup==='event'){
            setEventpopup(false);
        }
        else{
            setHelplinepopup(false);
        }
    }


    



    const navigate = useNavigate();

    const handleLogin = ()=>{
        navigate('/login')
    }

    const handleLogout = async()=>{
        props.showLoader();
        await axios.post('http://localhost:4000/api/auth/logout',{},{withCredentials:true}).then(response=>{
            console.log(response)
            props.handleLogin(false)
            localStorage.clear();
            navigate('/');
        }).catch(err=>{
            console.log(err)
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }



    
    // events api integration
    const[events,setEvents] = useState([]);

    const fetchEvents = async()=>{
        await axios.get('http://localhost:4000/api/notification/get').then(response=>{
            console.log(response.data)
            console.log("fetching data")
            setEvents(response.data.notification)
        }).catch(err=>{
            console.log(err)
        })
    }

    useEffect(()=>{
        if(eventpopup){
            fetchEvents();
        }
    },[eventpopup])
    




  return (
    <div className='header'>
        
        {/* header college details */}
        <div className='header-college-details'>

            <div className='header-college-details-left'>
                <img className='header-college-details-left-logo' src="src/assets/images.jpeg" alt="" />
                <div>
                    <div className='header-college-details-name'>राष्ट्रीय प्रौद्योगिकी संस्थान</div>
                    <div className='header-college-details-place'>उत्तराखंड</div>
                    <div className='header-college-details-name'>National Institue of Technology,</div>
                    <div className='header-college-details-place'>Uttarakhnad</div>
                </div>
            </div>

            <div className='header-college-details-right'>
                <div className='header-college-social-media'>
                    <a target='_blank' href='https://www.youtube.com/@nationalinstituteoftechnol7593'><img src='https://cdn-icons-png.flaticon.com/128/3670/3670147.png' className='header-social-media-image' /></a>
                    <a target='_blank' href='https://www.facebook.com/nitukofficial/'><img src='https://cdn-icons-png.flaticon.com/128/733/733547.png' className='header-social-media-image' /></a>
                    <a target='_blank' href='https://x.com/NIT_Uttarakhand'><img src='https://cdn-icons-png.flaticon.com/128/5968/5968830.png' className='header-social-media-image' /></a>
                    <a target='_blank' href='https://www.instagram.com/nitukofficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='><img src='https://th.bing.com/th/id/OIP.0wjhvLpjGf_-r-1lqG3QAQHaHw?rs=1&pid=ImgDetMain' className='header-social-media-image' /></a>
                </div>
                <input type='text' className='header-input-tags' />
            </div>

        </div>



        {/* navbar */}
        <div className='navbar'>

            {/* USE LOCATION HOOK is used here. and we had also changed div -> link. and use useState hook with conditional rendering. ${location.pathname==='/'?'active-link':null} */}
            <Link to={'/'} className={`navbar-links ${location.pathname==="/"?'active-link':null}`}>
                Home
            </Link>

            <Link to={'/login'} onClick={props.isLogin?handleLogout:handleLogin}  className={`navbar-links ${location.pathname==="/login"?'active-link':null}`}>
                {props.isLogin?"Logout":"login"}
            </Link>

            <Link to={'/stockView'} className={`navbar-links ${location.pathname==="/stockView"?'active-link':null}`}>
                Stock View
            </Link>
            

            {/* New event is not a link. it is just a pop-up. */}
            <div className='navbar-links event-link' onMouseEnter={()=>{handleOpenpopup("event")}} onMouseLeave={()=>{handleClosedpopup("event")}} >
                <div className='navbar-link-opt'>New Events <ArrowDropDownIcon/></div>
                {/* conditional rendering -> means jb eventpopup ki value true hogi jabhi ye div block show kro*/}
                {
                    eventpopup &&  <div className='navbar-dropdown-popup event-pop'>
                    {
                        events.map((item)=>{
                            return(
                                <div className='popup-notification'>{item.title} </div>
                            );
                        })
                    }
                    </div>
                }
            </div>

            <div className='navbar-links event-link' onMouseEnter={()=>{handleOpenpopup("helpline")}} onMouseLeave={()=>{handleClosedpopup("helpline")}}>
                <div className='navbar-link-opt'>Helpline <ArrowDropDownIcon/></div>
                {/*conditional rendering*/}
                {
                    helplinepopup && <div className='navbar-dropdown-popup helpline-pop'>
                    <div className='popup-notification'>police: 100</div>
                    <div className='popup-notification'>ambulance: 101</div>
                    </div>
                }
            </div>

        </div>



        {/* header banner */}
        {
            location.pathname==="/" &&  <div className='header-banner'>
            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV0JtwxcjNmUy0HNfNwUA4bbdNgAExlepqgG2yDgpKR2emOMi79JnaSHAFMHp5FAWbhrA&usqp=CAU"} className='header-banner-image' />
        </div>
        }
    

        <ToastContainer/>
    </div>
  )
}

export default Header

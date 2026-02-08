import React, { useState,useEffect } from 'react'
import './studentDashboard.css'
import VisibilityIcon from '@mui/icons-material/Visibility';
import Modal from '../../components/Modal/modal';
import StudentModal from './StudentModal/studentModal';
import axios from 'axios';
import { ToastContainer,toast } from 'react-toastify';

const StudentDashboard = (props) => {

    const [modal,setModal] = useState(false)

    //
    const [selectedHistory,setSelectedHistory] = useState(null)

    const handleOnOffModal=(item)=>{
        setModal(prev=>!prev)
        setSelectedHistory(item?item:null)
    }

    // fetch userInfo, user profile page.
    let userInfo = localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo")):null;

    const [history,setHistory] = useState([]);
    // console.log(userInfo)

    const fetchData = async()=>{
      props.showLoader();
      await axios.get(`http://localhost:4000/api/history/get?roll=${userInfo.roll}`,{withCredentials:true}).then((response)=>{
        console.log(response)
        // setHistory(response.data.history)
      }).catch(err=>{
        console.log(err)
        toast.error(err?.response?.data?.error);
      }).finally(()=>{
          props.hideLoader();
      })
    }

    useEffect(() => {
      // fetchData();
    }, [])
    

  return (
    <div className='student-dashboard'>
      <div className='student-info'>
        <div className='welcome-user'>Welcome, <span>{userInfo?.name}</span></div>
        <div className='welcome-user'>{userInfo?.roll}</div>
        <div className='welcome-user'>{userInfo?.email}</div>
      </div>

      <div className='student-data'>
        <div className='student-data-header'>
            <div className='student-header-title'>View</div>
            <div className='student-header-title'>Date</div>
        </div>

        <div className='student-row-items'>
          {
            history.map((item,index)=>{
              return(
                <div className='student-row-item' key={index}>
                  <div onClick={()=>{handleOnOffModal(item)}}><VisibilityIcon sx={{fontSize:30,cursor:"pointer"}}/></div>
                  <div>{item.createdAt.slice(0, 10).split("-").reverse().join("-")}</div>
                </div>
              )
            })
          }
           
        </div>
      </div>

      {
        modal && <Modal header={"Details"} handleClose={handleOnOffModal} children={<StudentModal selectedHistory={selectedHistory} />} />
      }

      <ToastContainer/>

    </div>
  )
}

export default StudentDashboard
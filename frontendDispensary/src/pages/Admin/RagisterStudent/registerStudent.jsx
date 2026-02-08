import React,{useState} from 'react'
import './registerStudent.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import SearchBox from '../../../components/SearchBox/searchBox';
import Modal from '../../../components/Modal/modal';
import Report from './Report/report';
import { ToastContainer,toast } from 'react-toastify';
import axios from 'axios'

const RegisterStudent = (props) => {

    const [searchStudent,setSearchStudent] = useState("")
    const handleOnChange = (value)=>{
        setSearchStudent(value)
    }
    
    // report modal ise created -> when to show this report(jab iski value true hogi.)  
    const [reportModal,setReportModal] = useState(false)  
    // isme hum reportModal ki value change krre h compare to previous value. this is used for closing the report
    const openClosedModal =()=>{
        setReportModal(prev=>!prev)  
    }

    const handleSubmit = (e)=>{  // defalut behaviour of the page of doing refresh the page is stoped.
        e.preventDefault();
    }



    // form handling:
    const [studentDetail,setStudentDetail] = useState({_id:"",name:"",email:"",roll:"",mobileNo:"",fatherName:"",fatherMobile:"",address:"",previous_health:"",age:"",bloodGroup:""});
    
    const handleOnChangeInputField=(event,key)=>{
        setStudentDetail({...studentDetail,[key]:event.target.value})
    }




    // api 
    const handleSearch = async()=>{
        // alert('hello')
        if(searchStudent.trim().length === 0) return toast.error("Please Enter Roll Number.")
        // props.showLoader();
        await axios.get(`http://localhost:4000/api/auth/get-student-by-roll/${searchStudent}`,{withCredentials:true}).then((response)=>{
            console.log(response)
            toast.success(response.data.message)
            setStudentDetail({...studentDetail,...response.data.student})
        }).catch(err=>{
            setStudentDetail({_id:"",name:"",email:"",roll:"",mobileNo:"",fatherName:"",fatherMobile:"",address:"",previous_health:"",age:"",bloodGroup:""})
            toast.error(err?.response?.data?.error);
        }).finally(()=>{
            // props.hideLoader();
        })

    }

    // update student
    const handleUpdateFunc = async()=>{
        if(studentDetail.name.trim().length === 0 || studentDetail.email.trim().length === 0 || studentDetail.roll.trim().length === 0 || studentDetail.mobileNo.trim().length === 0 ) return toast.error("Name,Mobile No and Roll Number Can't be empty")
        props.showLoader();
        const {_id,updatedAt,...student} = {...studentDetail}
        await axios.put(`http://localhost:4000/api/auth/update-student/${_id}`,student,{withCredentials:true}).then((resp)=>{
            console.log(resp)
            toast.success(resp.data.message)
        }).catch(err=>{
            toast.error(err?.response?.data?.error);
        }).finally(()=>{
            props.hideLoader();
        })
    }


    // register student
    const handleRegisterStudent = async()=>{
        if(studentDetail.name.trim().length === 0 || studentDetail.email.trim().length === 0 || studentDetail.roll.trim().length === 0 || studentDetail.mobileNo.trim().length === 0 ) return toast.error("Name,email,MobileNo and Roll Number Can't be empty")
        await axios.post('http://localhost:4000/api/auth/registerStudentByStaff',studentDetail,{withCredentials:true}).then((response)=>{
            toast.success(response.data.message)
        }).catch(err=>{
            setStudentDetail({_id:"",name:"",email:"",roll:"",mobileNo:"",fatherName:"",fatherMobile:"",address:"",previous_health:"",age:"",bloodGroup:""})
            toast.error(err?.response?.data?.error);
        }).finally(()=>{
            // props.hideLoader();
        })
    }


  return (
    <div className='register-student'>
        <Link to={'/admin/dashboard'} className='go-back'><ArrowBackIcon sx={{fontSize:35}}/>Back To Dashboard</Link>

        <SearchBox handleClick={handleSearch} placeholder={"Search By Roll No."} value={searchStudent}  onChange={handleOnChange}/>

        <div className='register-form-block'>
            <div className='register-form-header'>Register Student</div>
            <form className='register-form' onSubmit={handleSubmit}>
                <div className='register-form-div'>
                    {/*classname='input-box-register is already used in manageStaff. so no need to do the styling again */}
                    <div className='register-input-box'>
                        <input value={studentDetail.name} onChange={(event)=>handleOnChangeInputField(event,"name")} type="text" className='input-box-register' placeholder='Student Name'/> 
                    </div>
                    <div className='register-input-box'>
                        <input disabled={studentDetail?._id} value={studentDetail.email} onChange={(event)=>handleOnChangeInputField(event,"email")} type="email" className='input-box-register' placeholder='Enter Email'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.roll} onChange={(event)=>handleOnChangeInputField(event,"roll")} type="text" className='input-box-register' placeholder='Roll No.'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.mobileNo} onChange={(event)=>handleOnChangeInputField(event,"mobileNo")} type="text" className='input-box-register' placeholder='Mobile No.'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.fatherName} onChange={(event)=>handleOnChangeInputField(event,"fatherName")} type="text" className='input-box-register' placeholder="Father's Name"/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.fatherMobile} onChange={(event)=>handleOnChangeInputField(event,"fatherMobile")} type="text" className='input-box-register' placeholder="Father's Mobile No."/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.address} onChange={(event)=>handleOnChangeInputField(event,"address")} type="text" className='input-box-register' placeholder='Address'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.previous_health} onChange={(event)=>handleOnChangeInputField(event,"previous_health")} type="text" className='input-box-register' placeholder='Previous Health Issues'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.age} onChange={(event)=>handleOnChangeInputField(event,"age")} type="text" className='input-box-register' placeholder='Age'/> 
                    </div>
                    <div className='register-input-box'>
                        <input value={studentDetail.bloodGroup} onChange={(event)=>handleOnChangeInputField(event,"bloodGroup")} type="text" className='input-box-register' placeholder='Blood Group'/> 
                    </div>
                </div>

                {/* no need to style btn as the classname given to this button already. so it was designed earlier. */}
                {
                    studentDetail?._id ? <div className='block-divs'>
                        <button type='submit' className='form-btn reg-btn' onClick={handleUpdateFunc}>Update</button>
                        <button type='submit' className='form-btn reg-btn' onClick={openClosedModal}>Report</button>
                    </div>
                    : <button type='submit' className='form-btn reg-btn' onClick={handleRegisterStudent} >Register</button>
                }
            </form>
        </div>

        {reportModal && <Modal header="Report" handleClose={openClosedModal} children={<Report handleCloseModal={openClosedModal} studentDetail={studentDetail}/>} />}

        <ToastContainer/>

    </div>
  )
}

export default RegisterStudent

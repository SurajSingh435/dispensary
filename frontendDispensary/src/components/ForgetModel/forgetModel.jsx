import React,{useState} from 'react'
import './forgetModel.css'
import { ToastContainer,toast } from 'react-toastify'
import axios from 'axios'

const ForgetModel = (props) => {
    
    //  total 3 step h. 1st->email. 2nd->otp. 3rd->new pswrd
    const[step,setStep] = useState(1)

    // state to handle button
    const[buttonText,setButtonText] = useState("Send OTP")


    // create input field to store data.
    const[inputField,setInputField] = useState({email:"",otp:"",newPassword:""})

    const handleOnChange = (event,key)=>{
        setInputField({...inputField,[key]:event.target.value})
    }


    const handleForgetBtn = async()=>{
        if(step===1){
            await sendOTPToMail();
        }
        else if(step===2){
            await checkOTP();
        }
        else{
            await resetPassword()
        }
    }

    const sendOTPToMail = async()=>{
        if(inputField.email.trim().length === 0) return toast.error("Please Enter Email")
        props.showLoader();
        await axios.post('http://localhost:4000/api/auth/send-otp',{email:inputField.email}).then((response)=>{
            console.log(response)
            setStep(2);
            setButtonText("Enter the OTP")
            alert(response.data.message)
        }).catch(err=>{
            alert(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

    const checkOTP = async()=>{
        if(inputField.otp.trim().length === 0) return toast.error("Please Enter OTP")
        props.showLoader()
        await axios.post('http://localhost:4000/api/auth/verify-otp',{email:inputField.email,otp:inputField.otp}).then((response)=>{
            setStep(3)
            setButtonText("Update New Password")
            alert(response.data.message)
        }).catch(err=>{
            alert(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

    const resetPassword = async()=>{
        if(inputField.newPassword.trim().length === 0) return toast.error("Please Enter new Password")
        props.showLoader();
        await axios.post('http://localhost:4000/api/auth/reset-password',{email:inputField.email,newPassword:inputField.newPassword}).then((response)=>{
            alert(response.data.message)
            props.closeModal()
        }).catch(err=>{
            alert(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

  return ( 
    <div className='forget-password-model'>
        <div className='signup-page-card'>
            <div  className='card-header-form'>Reset Password</div>    
            <div>
                <input value={inputField.email} disabled={step!=1} onChange={(e)=>handleOnChange(e,'email')} type="email" placeholder='Enter Email Id'  className='form-input'/>
                { (step===2 || step===3) && <input value={inputField.otp} disabled={step!=2} onChange={(e)=>handleOnChange(e,'otp')} type="text" placeholder='Enter OTP'  className='form-input'/>}
                {(step===3) && <input value={inputField.newPassword} onChange={(e)=>handleOnChange(e,'newPassword')} type="password" placeholder='New Password'  className='form-input'/>}
            </div>
            <div className='form-btn forget-password-btn' onClick={handleForgetBtn} >{buttonText}</div>
            <div className='form-btn forget-password-btn' onClick={()=>props.closeModal()}>Cancel</div>
        </div>
        <ToastContainer/>
    </div>
  )
}

export default ForgetModel

import React,{useState} from 'react'
import './login.css'
import {toast,ToastContainer} from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import ForgetModel from '../../components/ForgetModel/forgetModel.jsx'

const Login = (props) => {

  const navigate = useNavigate()

  // made state to handle login-card nd register-card  (form hadndling)
  const [loginField,setLoginField] = useState({email:"",password:""});
  const [registerField,setRegisterField] =useState({name:"",email:"",password:"",roll:""});

  const handleOnChange = (event,key,card)=>{
    if(card==="login"){
      setLoginField({...loginField,[key]:event.target.value})
    }
    else{
      setRegisterField({...registerField,[key]:event.target.value})
    }
  }
  


  const handleLogin = async()=>{
    if(loginField.email.trim()===" " || loginField.password.trim()===" ")
      return toast.error("Please Enter Credentials")

    props.showLoader();
    // now api call
    /*
      'loginField'
      This is the request body.
      loginField is likely a React state object, like:
      const [loginField, setLoginField] = useState({ email: '', password: '' });

     { withCredentials: true }
      This is very important when you're using cookies for authentication.
      withCredentials: true allows Axios to:
      Send cookies (like session or JWT cookies) along with the request
      Accept cookies sent by the backend in the response
    */
    await axios.post('http://localhost:4000/api/auth/login',loginField,{withCredentials:true}).then((response)=>{
      console.log(response)
      localStorage.setItem('token',response.data.token);
      localStorage.setItem('userInfo',JSON.stringify(response.data.user));
      localStorage.setItem('isLogin',true);
      props.handleLogin(true);
      if(response.data.user.role === 'student'){
        navigate(`/student/${response.data.user.id}`)
      }
      else{
        navigate('/admin/dashboard')
      }
    }).catch(err=>{
      console.log(err)
      toast.error(err?.response?.data?.error);
    }).finally(()=>{
      props.hideLoader();
    })
  }


  const handleRegister = async()=>{
    if(registerField.email.trim()===" " || registerField.password.trim()===" " || registerField.name.trim()===" " || registerField.roll.trim()===" ")
      return toast.error("Please Enter All the Credentials")
    if(registerField.name.length < 3) return toast.error("Name should be greater than 2 characters.")
    props.showLoader();
    await axios.post('http://localhost:4000/api/auth/register',registerField).then(response =>{
      toast.success("User Registered Successfully")
    }).catch(err=>{
      toast.error(err?.response?.data?.error);
    }).finally(()=>{
      props.hideLoader();
    })
  }
  

  // state handle to form forgetModel 
  const[forgetPassword,setforgetPassword] = useState(false);
  const handleForgetModel = ()=>{
    setforgetPassword(prev=>!prev)
  }


  return (
    <div className='login-page'>

      <div className='login-page-card'>
        <div className='card-header-form'>Login</div>
        <div className='form-input-fields'>
            <input value={loginField.email} onChange={(event)=>handleOnChange(event,'email','login')} className='form-input' type="email" placeholder='Enter Email ID'/>
            <input value={loginField.password} onChange={(event)=>handleOnChange(event,'password','login')} className='form-input' type="password" placeholder='Your Password'/>
            <div className='form-btn' onClick={handleLogin} >Login</div>
        </div>
        <div className='forgot-password-link' onClick={handleForgetModel}>Forgot Password ?</div>
      </div>

      <div className='signup-page-card'>
        <div className='card-header-form'>Register</div>
        <div className='form-input-fields'>
            <input value={registerField.name} onChange={(event)=>handleOnChange(event,'name','register')} className='form-input' type="text" placeholder='Enter Your Name'/>
            <input value={registerField.email} onChange={(event)=>handleOnChange(event,'email','register')} className='form-input' type="email" placeholder='Enter Email ID'/>
            <input value={registerField.password} onChange={(event)=>handleOnChange(event,'password','register')} className='form-input' type="password" placeholder='Your Password'/>
            <input value={registerField.roll} onChange={(event)=>handleOnChange(event,'roll','register')} className='form-input' type="text" placeholder='Enter Roll No'/>
            <div className='form-btn' onClick={handleRegister}>Register</div>
        </div>
      </div>


      <ToastContainer/>


      {
        forgetPassword && <ForgetModel showLoader={props.showLoader} hideLoader={props.hideLoader} closeModal = {handleForgetModel} />
      }

    </div>
  )
}

export default Login


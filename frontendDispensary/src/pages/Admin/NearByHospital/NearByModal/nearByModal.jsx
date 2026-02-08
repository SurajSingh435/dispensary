import React,{useState,useEffect} from 'react'
import './nearByModal.css'
import { ToastContainer,toast } from 'react-toastify';
import axios from 'axios';

const NearByModal = (props) => {

    // form handling:
    const [inputField,setInputField] = useState({name:"",address:"",contact:""});
      
    const handleOnChange=(event,key)=>{
        setInputField({...inputField,[key]:event.target.value})
    }

    
    // api handle

    useEffect(()=>{
      if(props.clickedItem){
        setInputField({...inputField,name:props.clickedItem.name,address:props.clickedItem.address,contact:props.clickedItem.contact})
      }
    },[])

    const updateHospital = async()=>{
        await axios.put(`http://localhost:4000/api/hospital/update/${props.clickedItem._id}`,inputField,{withCredentials:true}).then((response)=>{
            window.location.reload()
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        })
    }


    // api to add
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(inputField.name.trim().length === 0 || inputField.address.trim().length === 0 || inputField.contact.trim().length === 0 ){
          return toast.error("Please enter all fields")
        }
        if(props.clickedItem){
            updateHospital();
            return;
        }
        await axios.post('http://localhost:4000/api/hospital/add',inputField,{withCredentials:true}).then((response)=>{
          window.location.reload();
        }).catch(err=>{
          toast.error(err?.response?.data?.error)
        }).finally(()=>{
          props.hideLoader()
        })
    }

  return (
    <div>
      <form className='register-form' onSubmit={handleSubmit}>
            <div className='register-form-div'>
                {/*classname='input-box-register is already used in manageStaff. so no need to do the styling again */}
                <div className='register-input-box'>
                        <input value={inputField.name} onChange={(event)=>handleOnChange(event,"name")} type="text" className='input-box-register' placeholder='Name'/> 
                </div>
                <div className='register-input-box'>
                        <input value={inputField.address} onChange={(event)=>handleOnChange(event,"address")} type="text" className='input-box-register' placeholder='Address'/> 
                </div>
                <div className='register-input-box'>
                        <input value={inputField.contact} onChange={(event)=>handleOnChange(event,"contact")} type="text" className='input-box-register' placeholder='Contact No.'/> 
                </div>   
            </div>

            {/* no need to style btn as the classname given to this button already. so it was designed earlier. */}
            <button type='submit' className='form-btn reg-btn'>{props.clickedItem?"Update":"Add"}</button>
        </form>
        <ToastContainer/>
    </div>
  )
}

export default NearByModal

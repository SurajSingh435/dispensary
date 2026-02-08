import React,{useState,useEffect} from 'react'
import './facilityModal.css'
import { ToastContainer,toast } from 'react-toastify';
import axios from 'axios';

const FacilityModal = (props) => {

    // form handling: import use state for this.
    const [inputField,setInputField] = useState({title:"",description:""});
      
    const handleOnChange=(event,key)=>{
        setInputField({...inputField,[key]:event.target.value})
    }

    
    // api handle

    useEffect(()=>{
        if(props.clickedItem){
            setInputField({...inputField,title:props.clickedItem.title,description:props.clickedItem.description})
        }
    },[])

    const updateFacility = async()=>{
        await axios.put(`http://localhost:4000/api/facility/update/${props.clickedItem._id}`,inputField,{withCredentials:true}).then((response)=>{
            window.location.reload()
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(inputField.title.trim().length === 0 || inputField.description.trim().length===0){
            return toast.error("Please enter all the fields")
        }
        if(props.clickedItem){
            updateFacility();
            return;
        }
        await axios.post('http://localhost:4000/api/facility/add',inputField,{withCredentials:true}).then((response)=>{
            console.log(inputField)
            window.location.reload()
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        })
    }

    

  return (
    <div>
      <form className='register-form' onSubmit={handleSubmit}>
                <div className=''>
                    {/*classname='input-box-register is already used in manageStaff. so no need to do the styling again */}
                    <div className='register-input-box'>
                        <input value={inputField.title} onChange={(event)=>handleOnChange(event,"title")} type="text" className='input-box-register' placeholder='Enter Title'/> 
                    </div>
                    <div className='register-input-box' style={{marginTop:20}}>
                        <textarea value={inputField.description} onChange={(event)=>handleOnChange(event,"description")} cols={450} rows={10} type="text" className='input-box-register' placeholder='Add Description'/> 
                    </div>
                </div>

                {/* no need to style btn as the classname given to this button already. so it was designed earlier. */}
                <button type='submit' className='form-btn reg-btn'>{props.clickedItem?"Update":"Add"}</button>
            </form>
            <ToastContainer/>
    </div>
  )
}

export default FacilityModal
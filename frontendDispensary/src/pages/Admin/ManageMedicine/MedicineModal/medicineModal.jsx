import React,{useEffect, useState} from 'react'
import './medicineModal.css'
import { ToastContainer,toast } from 'react-toastify';
import axios from 'axios';

const MedicineModal = (props) => {

    // form handling:
    const [medicine,setMedicine] = useState({name:"",quantity:"",usage:""});
    
    const handleOnChange=(event,key)=>{
        setMedicine({...medicine,[key]:event.target.value})
    }

    // handle api to add medicines

    //update krne k ley api call
    const updateValue = async()=>{
        props.showLoader()
        await axios.put(`http://localhost:4000/api/medicine/update/${props.clickedMedicine._id}`,medicine,{withCredentials:true}).then((resp)=>{
            window.location.reload()
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }


    // add medicine api call
    const handleSubmit= async(e)=>{
        e.preventDefault()

        if(props.clickedMedicine){
            updateValue()
            return;
        }

        if(medicine.name.trim().length === 0 || medicine.quantity.trim().length === 0 || medicine.usage.trim().length === 0 ){
            return toast.error("Please Enter All Fields")
        }
        props.showLoader();
        await axios.post('http://localhost:4000/api/medicine/add',medicine,{withCredentials:true}).then((response)=>{
            window.location.reload();
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

    useEffect(()=>{
        if(props.clickedMedicine){
            setMedicine({...medicine,name:props.clickedMedicine.name,quantity:props.clickedMedicine.quantity,usage:props.clickedMedicine.usage})
        }
    },[])



  return (
    <form onSubmit={handleSubmit}>
        <div className='register-form-div'>
            {/*classname='input-box-register is already used in manageStaff. so no need to do the styling again */}
            <div className='register-input-box'>
                <input value={medicine.name} onChange={(event)=>handleOnChange(event,"name")} type="text" className='input-box-register' placeholder='Medicine Name'/> 
            </div>
            <div className='register-input-box'>
                <input value={medicine.quantity} onChange={(event)=>handleOnChange(event,"quantity")} type="number" className='input-box-register' placeholder='Quantity'/> 
            </div>
            <div className='register-input-box'>
                <input value={medicine.usage} onChange={(event)=>handleOnChange(event,"usage")} type="text" className='input-box-register' placeholder='Usage'/> 
            </div>
        </div>
        <button type='submit' className='form-btn reg-btn'>{props.clickedMedicine?"Update":"Add"}</button>
        <ToastContainer/>
    </form>
  )
}

export default MedicineModal

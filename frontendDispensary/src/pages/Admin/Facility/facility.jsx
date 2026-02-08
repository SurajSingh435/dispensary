import React, { useState,useEffect } from 'react'
import './facility.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Modal from '../../../components/Modal/modal';
import FacilityModal from './FacilityModal/facilityModal';
import axios from 'axios'
import { ToastContainer,toast } from 'react-toastify';

const Facility = (props) => {

    const [modal,setModal] = useState(false)
    const [clickedItem,setClickedItem] = useState(null) 
    const onOffModal=()=>{
        if(modal){
            setClickedItem(null)
        }
        setModal(prev => !prev)
    }


    

    // api
    const [data,setData] = useState([])

    const fetchData = async()=>{
        props.showLoader();
        await axios.get('http://localhost:4000/api/facility/get').then((response)=>{
            setData(response.data.facility)
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader()
        })
    }

    useEffect(() => {
      fetchData();
    }, [])


    // handle edit api
    const handleEdit = async(item)=>{
        setClickedItem(item)
        setModal(true)

    }

    // handle delete api
    const filterOutData = (id)=>{
        let newArr = data.filter((item)=>item._id!==id)
        setData(newArr)
    }

    const handleDelete = async(id)=>{
        props.showLoader();
        await axios.delete(`http://localhost:4000/api/facility/delete/${id}`,{withCredentials:true}).then((response)=>{
            filterOutData(id)
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader()
        })
    }
    

  return (
    <div className='admin-facility'>
        <Link to={'/admin/dashboard'} className='go-back'><ArrowBackIcon sx={{fontSize:35}}/>Back To Dashboard</Link>

        <div className='admin-facility-header'>
            <div>Facilities</div>
            <div className='add-facility-btn' onClick={onOffModal}>Add</div>
        </div>

        <div className='admin-facility-rows'>
            {
                data.map((item)=>{
                    return(
                        <div className='admin-facility-row' key={item._id}>
                            <div className='admin-facility-left'>
                                <div className='admin-facility-title'>{item.title}</div>
                                <div className='admin-facility-title-content'>{item.description}</div>

                                <div className='admin-facility-title-content-by' style={{marginTop: "15px"}}>Added By: {item.addedBy.name}</div>
                            </div>
                            <div className='admin-facility-btns'>
                                <div onClick={()=>handleEdit(item)} ><EditIcon sx={{fontSize:33,cursor:'pointer'}}/></div>
                                <div onClick={()=>handleDelete(item._id)}><DeleteIcon sx={{fontSize:33,cursor:'pointer'}}/></div>
                            </div>
                        </div>
                    )
                })
            }
        </div>

        {/* conditionally rendering of this modal.*/}
        {
            modal && <Modal header="Add Facility" handleClose={onOffModal} children={<FacilityModal clickedItem={clickedItem} />}/>
        }

        <ToastContainer/>

    </div>
  )
}

export default Facility
import React,{useEffect, useState} from 'react'
import './adminGallery.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import AddModal from './AddModal/addModal';
import DeleteModal from './DeleteModal/deleteModal';
import axios from 'axios';
import {ToastContainer,toast} from 'react-toastify'

const AdminGallery = (props) => {

    const [addModal,setAddModal] = useState(false);

    const [deletModal,setDeleteModal] = useState(false);

    const [clickedItem,setClickedItem] = useState(null) // state to delete
    
    const setAddModalfunc=()=>{
        setAddModal(prev=>!prev)
    }

    const setDeleteModalFunc=(item=null)=>{
        if(deletModal){
            setClickedItem(null)
        }
        else{
            setClickedItem(item)
        }
        setDeleteModal(prev=>!prev)
    }

    // api call

    const [data,setData] = useState([])

    const fetchData = async()=>{
        props.showLoader();
        await axios.get('http://localhost:4000/api/gallary/get').then((response)=>{
            console.log(response)
            setData(response.data.images)
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

    useEffect(()=>{
        fetchData()
    },[])



  return (
    <div className='gallery-admin'>
        <Link to={"/admin/dashboard"} className="go-back"><ArrowBackIcon sx={{ fontSize: 35 }} />Back To Dashboard</Link>

        <div className='add-pic-gallary-btn' onClick={setAddModalfunc}>Add Pic</div>

        <div className='gallary-home'>
            {
                data.map((item)=>{
                    return(
                        <div className='gallary-home-image-block img-admin' onClick={()=>setDeleteModalFunc(item)}>
                            <img src={item.link} className='gallary-home-image'/> 
                        </div>
                    )
                })
            }
            
        </div> 
        
        {
            addModal && <AddModal onClose={setAddModalfunc}/>
        }

        {
            deletModal && <DeleteModal clickedItem={clickedItem} onClose={setDeleteModalFunc}/>
        }

        <ToastContainer/>

    </div>
  )
}

export default AdminGallery

import React, { useState,useEffect } from "react";
import "./nearByHospital.css";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Modal from '../../../components/Modal/modal';
import NearByModal from "./NearByModal/nearByModal";
import axios from "axios";
import { ToastContainer,toast } from "react-toastify";

const NearByHospital = (props) => {

    const [modal,setModal] = useState(false)

    const onOffModal = ()=>{
      if(modal){
        setClickedItem(null)
      }
      setModal(prev=>!prev)
    }

    //
    const [clickedItem,setClickedItem] = useState(null) 


    // api call
    const[data,setData] = useState([]);

    const fetchData = async()=>{
        props.showLoader();
        await axios.get('http://localhost:4000/api/hospital/get').then((response)=>{
          // console.log(response)
            setData(response.data.hospitals)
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
      await axios.delete(`http://localhost:4000/api/hospital/delete/${id}`,{withCredentials:true}).then((response)=>{
        filterOutData(id)
      }).catch(err=>{
        toast.error(err?.response?.data?.error)
      }).finally(()=>{
        props.hideLoader()
      })
    }
    

  return (
    <div className="admin-facility">
      <Link to={"/admin/dashboard"} className="go-back">
        <ArrowBackIcon sx={{ fontSize: 35 }} />
        Back To Dashboard
      </Link>

      <div className="admin-facility-header">
        <div>Near By Hospital</div>
        <div className="add-facility-btn" onClick={onOffModal}>
          Add
        </div>
      </div>

      <div className="admin-facility-rows">
        {
          data.map((item,index)=>{
            return (
              <div className="admin-facility-row" key={item._id}>
                <div className="admin-facility-left">
                  <div className="admin-facility-title">{item.name}</div>
                  <div className="admin-facility-title-content">{item.address}</div>
                  <div className="admin-facility-title-content">{item.contact}</div>
                  <div className="admin-facility-title-content-by" style={{ marginTop: "15px" }}>Added By:{item?.addedBy?.name}</div>
                </div>
                <div className="admin-facility-btns">
                  <div onClick={()=>handleEdit(item)} ><EditIcon sx={{ fontSize: 33,cursor:'pointer' }} /></div>
                  <div onClick={()=>handleDelete(item._id)} ><DeleteIcon sx={{ fontSize: 33,cursor:'pointer' }} /></div>
                </div>
              </div>
            )
          })
        }        
      </div>

      {/* conditionally rendering of this modal.*/}
      {modal && (<Modal header="Add Hospital" handleClose={onOffModal} children={<NearByModal clickedItem={clickedItem} />} />)}

      <ToastContainer/>

    </div>
  );
};

export default NearByHospital;

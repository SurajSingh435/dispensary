import React,{useState,useEffect} from 'react'
import './manageMedicine.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import SearchBox from '../../../components/SearchBox/searchBox';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Modal from '../../../components/Modal/modal';
import MedicineModal from './MedicineModal/medicineModal';
import axios from 'axios';
import { ToastContainer,toast } from 'react-toastify';

const ManageMedicine = (props) => {

    const [medicineSearch,setMedicineSearch] = useState("")
    const onChangeValue = (value)=>{
        setMedicineSearch(value);
    }

    // edit krne k ley
    const[clickedMedicine,setClickedMedicine] = useState(null)
    //add button p click krnge toh ek modal open hoga. usko handle karne k ley state creation.
    const [addModal, setAddModal] = useState(false)
    const onOffModal= ()=>{
        if(addModal){
            setClickedMedicine(null)
        }
        setAddModal(prev=>!prev)
    }

    // manage medicines.
    const [data,setData] = useState([])


    
    const fetchData = async()=>{
        // props.showLoader();
        await axios.get(`http://localhost:4000/api/medicine/search-by-name?name=${medicineSearch}`).then((response)=>{
            console.log(response)
            setData(response.data.medicines)
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }

    useEffect(() => {
      fetchData();
    }, [medicineSearch])


    // edit krne k ley
    const handleEdit = (item)=>{
        setClickedMedicine(item)
        setAddModal(true)
    }
    

    // delete krne k ley api call

    const filterOutMedicine = (id)=>{
        let newArr = data.filter((item)=>item._id!==id)
        setData(newArr)
    }

    const handleDelete = async(id)=>{
        props.showLoader();
        await axios.delete(`http://localhost:4000/api/medicine/delete/${id}`,{withCredentials:true}).then((resp)=>{
            filterOutMedicine(id)
        }).catch(err=>{
            toast.error(err?.response?.data?.error)
        }).finally(()=>{
            props.hideLoader();
        })
    }


    

  return (
    <div className='manageMedicine'>
        <Link to={'/admin/dashboard'} className='go-back'><ArrowBackIcon sx={{fontSize:35}}/>Back To Dashboard</Link>

        <div className='top-manage-medicine'>
            <SearchBox placeholder="Search Medicine" value={medicineSearch} onChangeValue={onChangeValue}/>
            <div className='add-manage-medicine' onClick={onOffModal}>Add</div>
        </div>

        <div className='manageMedicine-card'>
            <div className='report-form-rows'>
                <div className='report-form-header'>
                    <div className='col-1-rm'>Sr. No.</div>
                    <div className='col-1-rm'>Medicine Name</div>
                    <div className='col-2-rm'>Added By</div>
                    <div className='col-3-rm'>Quantity</div>
                    <div className='col-4-rm'>Edit</div>
                    <div className='col-4-rm'>Delete</div>
                </div>
        
        
                <div className='report-form-row-block'>
                    {
                        data.map((item,index)=>{
                            return (
                            <div className='report-form-row'>
                                <div className='le'>{index+1}</div>
                                <div className='le col-2-rm'>{item.name}</div>
                                <div className=' col-2-rm'>{item?.addedBy?.name}</div>

                                <div className='col-3-rm'>{item.quantity}</div>
                                <div onClick={()=>{handleEdit(item)}} className='edit-icon'><EditIcon sx={{fontSize:35,cursor:'pointer'}}/></div>
                                <div onClick={()=>{handleDelete(item._id)}} className=' delete-icon'><DeleteIcon sx={{fontSize:35}}/></div>
                            </div> )
                        })
                    }

                    {
                        data.length===0 && <div className='report-form-row'>
                            <div className=''>No Medicine yet</div>
                        </div>
                    }

                </div>
            </div>
        </div>

        {
            addModal && <Modal header="Add Medicine" handleClose={onOffModal} children={<MedicineModal clickedMedicine={clickedMedicine} showLoader={props.showLoader} hideLoader={props.hideLoader}/>}/>
        }
    
        <ToastContainer/>

    </div>
  )
}

export default ManageMedicine

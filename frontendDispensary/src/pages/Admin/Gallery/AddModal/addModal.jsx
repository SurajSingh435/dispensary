import React, { useState } from 'react'
import './addModal.css'
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const AddModal = (props) => {

  const [image,setImage] = useState(null);

  const [loader,setloader] = useState(false);

  const uploadImage = async(e)=>{
    const files = e.target.files;
    const data = new FormData();
    data.append('file',files[0]) ;

    data.append('upload_preset',"college_dispensary")
    setloader(true)
    try{
      const response = await axios.post("https://api.cloudinary.com/v1_1/dwr5dqhz9/image/upload",data);
      const imageUrl = response.data.url;
      setImage(imageUrl)
    }catch(err){
      console.log(err)
    }finally{
      setloader(false)
    }
  }

  const handleSubmit = async()=>{
    await axios.post('http://localhost:4000/api/gallary/add',{link:image},{withCredentials:true}).then((response)=>{
      window.location.reload();
    }).catch(err=>{
      console.log(err)
    })
  }

  return (
    <div className='addModal'>
        <div className='addModal-card'>
            <div className='add-images-font-size'>Add Images</div>
            <div className='modal-add-btns'>
                <div className='cancel-modal-btn' onClick={()=>props.onClose()}>Cancel</div>

                <label htmlFor="fileInput" className='cancel-modal-btn'>Upload</label>
                {/* LEARN HOW TO USE THIS THING */}
                <input type="file" id='fileInput' accept='image/*' className='cancel-file' onChange={(e)=>{uploadImage(e)}} />

            </div>

            {
              loader && <Box sx={{ display: 'flex' }}><CircularProgress /></Box>
            }

            {
              image && <img src={image} style={{width:"200px",height:"185px",marginTop:20}}/>
            }

            {
              image && <div className='cancel-modal-btn' onClick={handleSubmit}>Submit</div>
            }
        </div>
    </div>
  )
}

export default AddModal

// preset-name = college_dispensary
// cloudinary cloud name - dwr5dqhz9
// API key - 581138822974132

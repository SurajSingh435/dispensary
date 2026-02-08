import React,{useState, useEffect} from 'react'
import "./Facilities.css"
import axios from 'axios'


const Facilities = (props) => {

  // useState to handel facilities add and delete. initially data value is empty.
  const [data,setData] =  useState([]);



  useEffect(()=>{
    const fetchData = async()=>{
        props.showLoader();
        await axios.get("http://localhost:4000/api/facility/get").then((respnse)=>{
          setData(respnse.data.facility)
        }).catch(err=>{
          console.log(err)
        }).finally(()=>{
          props.hideLoader()
        })
      }
        fetchData()
  },[])



  return (
    <div className='facility'>
      <div className='facility-header'>
        List of facilities availabe at NIT UTTARAKHAND HEALTH CENTRE:
      </div>

      <div className='facility-lists'>
        {
          data.map((item,index)=>{
            return(
              <div className='facility-list'>
                <div className='facility-list-header'>{item.title}</div>
                <p className='facility-list-value'>{item.description}</p>
              </div>
            );
          })
        }
        
      </div>

    </div>
  )
}

export default Facilities

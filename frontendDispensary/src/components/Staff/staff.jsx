import React,{useEffect, useState} from 'react'
import "./staff.css"
import TableComp from '../Table/tableComp'  // table code imported from mui. 
import axios from 'axios'


const Staff = (props) => {

    const staffHeader = ["Name","Designation","EmailId","Contact No."]

    // const rowData = [
    //     {
    //         name: "Suraj",
    //         designation: "HR",
    //         email: "bt22cse001@nituk.ac.in",
    //         contact: 8619737922
    //     }
    // ]




    
    const [rowData,setRowData] =  useState([]);  // made use state to set rowData taken from mongodb.

    // function to get only name,designation,email,mobileNo from the overall data of the staff
    const getFormattedData = (data)=>{
      let newarr = data.map((item)=>{
        return {name:item.name,designation:item.designation,email:item.email,contact:item.mobileNo}
      })
      setRowData(newarr)
    }

    // useEffect hook is used to link the frontend with the backend with the help of axios.
    useEffect(()=>{
      const fetchData = async()=>{
      props.showLoader();
      await axios.get("http://localhost:4000/api/auth/get-staff").then((respnse)=>{
        // console.log(respnse)
        getFormattedData(respnse.data.staffs);
      }).catch(err=>{
        console.log(err)
      }).finally(()=>{
        props.hideLoader();
      })
    }
      fetchData()
    },[])
    



  return (
    <div className='staff'>
      <TableComp header={staffHeader} data={rowData}/>
    </div>
  )
}

export default Staff
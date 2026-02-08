import React,{useState,useEffect} from 'react'
import "./NearByHospitals.css"
import TableComp from '../Table/tableComp'
import axios from 'axios'

const NearByHospitals = (props) => {

    const hospitalheaders = ["Sn No.","Name","Address","Contact"]
    // const rowData = [
    //     {
    //         sno: "1",
    //         name: "Suraj",
    //         address: "Baghpat",
    //         contact: "8791XXXXXX"
    //     },
    //     {
    //         sno: "2",
    //         name: "Suyash",
    //         address: "Mirzapur",
    //         contact: "8791XXXXXX"
    //     }
    // ]


    
    const [rowData,setRowData] =  useState([]);

    const getFormattedData = (data)=>{
      let newarr = data.map((item,ind)=>{
        return {srNo:ind+1,name:item.name,address:item.address,contact:item.contact}
      })
      setRowData(newarr)
    }

    useEffect(()=>{
      const fetchData = async()=>{
        props.showLoader();
      await axios.get("http://localhost:4000/api/hospital/get").then((respnse)=>{
        getFormattedData(respnse.data.hospitals)
      }).catch(err=>{
        console.log(err)
      }).finally(()=>{
        props.hideLoader();
      })
    }
    fetchData()
    },[])
    

  return (
    <div>
      <TableComp header={hospitalheaders} data={rowData}/>
    </div>
  )
}

export default NearByHospitals

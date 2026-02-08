import React, { useState,useEffect } from 'react'
import './stockView.css'
import SearchBox from '../../components/SearchBox/searchBox'
import TableComp from '../../components/Table/tableComp';
import axios from 'axios'



const StockView = (props) => {

    const [medicineName,setMedicineName] = useState("");  

    const handleInputChange=(value)=>{
        setMedicineName(value)
    }

    const header = ["Sr No.","Name","Quantity","Usage"];
    // const rowData = [
    //     {
    //         sno:1,
    //         name:"Suraj",
    //         quan:23,
    //         usage:"Fever"
    //     }
    // ]



    

    const [stocks,setStocks] = useState([]); // 

    const getFormattedData = (data)=>{
      let newarr = data.map((item,ind)=>{
        return {srNo: ind+1,name:item.name,quantity:item.quantity,usage:item.usage}
      })
      setStocks(newarr);
    }

    const fetchData = async()=>{
      props.showLoader()
      await axios.get(`http://localhost:4000/api/medicine/search-by-name?name=${medicineName}`).then((response)=>{
        // console.log(response)
        if(response.data.medicines.length === 0){
          setStocks([]);
        }
        getFormattedData(response.data.medicines)
      }).catch(err=>{
        console.log(err)
      }).finally(()=>{
        props.hideLoader()
      })
    }


    useEffect(() => {
      fetchData()
    }, [medicineName])
    

  return (
    <div className='stock-page'>
      <SearchBox placeholder="Search Medicine" value={medicineName} onChange={handleInputChange} />
      <div className='stock-page-card'>
        <TableComp header={header} data={stocks} />
      </div>
    </div>   
  )
}

export default StockView
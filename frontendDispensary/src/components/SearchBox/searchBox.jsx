import React from 'react'
import './SearchBox.css'
import SearchIcon from '@mui/icons-material/Search';

const SearchBox = (props) => {

    const placeholder = props.placeholder?props.placeholder:"";  // validation bhi sath m kr rhe h.
    
    const value = props.value?props.value:"";

    const handleOnChange = (event)=>{
        if(props.onChange){
            props.onChange(event.target.value)   // Get the value typed in an input box → event.target.value
        }
    }

    const handleClick = ()=>{
      if(props.handleClick){
        props.handleClick();
      }
    }

  return (
    <div className='stock-page-searchBox'>
        <input className='input-box' value={value} onChange={(event)=>handleOnChange(event)} type="text" placeholder={placeholder}/>
        <div className='search-btn' onClick={handleClick}><SearchIcon sx={{fontSize:36}}/></div>
    </div>
  )
}

export default SearchBox








//value -> medicineName/searchStudent
//onChange -> whenever the input changes, this handleOnChange fn will be called nd the input of the fn is what is written inside the search Box.






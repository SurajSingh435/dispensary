import  { useState ,useEffect} from 'react'
import './record.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import SearchBox from '../../../components/SearchBox/searchBox';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import Modal from '../../../components/Modal/modal';
import RecordModal from './RecordModal/recordModal';
import axios from 'axios'
import { ToastContainer,toast } from 'react-toastify';
import StudentAllFiles from './StudentAllDetails/studentAllFiles';

const Record = (props) => {

  const [studentRoll,setStudentRoll] = useState("");
  const onChangeField = (value)=>{
    setStudentRoll(value)
  }


  // states to handle year, months and current year-----------------
  const [listOfYear,setListOfYear] = useState([]);
  const [listOfMonths,setListOfMonths] = useState([]); //jo jo months hogye h sirf vhi months show honge. not all months in a year.
  const currentYear = new Date().getFullYear();// this will goona return current year.

  const [selectedYear,setSelectedYear] = useState("")   // current value ko store for comparison.
  const [selectedMonth,setSelectedMonth] = useState("") // current value ko store for comparison.

  useEffect(() => {
    if (selectedMonth === "" || selectedYear === "") return;
    fetchData();
  }, [selectedYear, selectedMonth]);  // jab mera selectedYear and selectedMonth change ho. then ye useEffect came into the picture.

  useEffect(() => {
    // year's logic
    let arr = [];
    for (let i=2025; i<=parseInt(currentYear); i++){
      arr.unshift(i.toString())   
    }
    // This creates a list of years from 2025 to current year, and adds them to the front of the array (latest year first).
    // Example output in 2025: ["2025"]
    // Example output in 2028: ["2028", "2027", "2026", "2025"]
    setListOfYear(arr);
    setSelectedYear(arr[0]);
    // Saves this year list in state.
    // Sets the latest year (e.g., 2028) as the selected one.

    // month's logic
    const months = [
      "January","February","March","April","May","June","July","August","September","October","November","December"
    ];
    // A static array of all month names
    const currentMonthIndex = new Date().getMonth(); // 0th for jan, 1st for feb, .... 11th for december.
    // getMonth() returns a number from 0 (Jan) to 11 (Dec).
    // So if today is July, you'll get 6.
    const pastAndCurrentMonths = months.slice(0,currentMonthIndex+1);
    // This slices the months array from index 0 to current month, inclusive.
    // If current month is July (index 6), result will be:
    // ["January", "February", ..., "July"]

    //
    setListOfMonths(pastAndCurrentMonths)
    setSelectedMonth(pastAndCurrentMonths[pastAndCurrentMonths.length - 1]);
    // Selects the current month as the default selected month.
  }, [])



  //-----------------
  const[selectedAllDetails,setSelectedAllDetails] = useState(null)
  const [allRecordsModel,setAllRecordsModel] = useState(false)
  const onOffAllRecords = ()=>{
    if(allRecordsModel) setSelectedAllDetails(null)
    setAllRecordsModel(prev=>!prev)
  }



  // state handle for "EYE" button for show the modal.------------------
  const [modal,setModal] = useState(false);
  const onOffModal = ()=>{
    setModal(prev=>!prev)
  }
  // modal.------------------
  const [selectedHistory,setSelectedHistory] = useState(null);
  const handleOnOpenModal=(item)=>{
    setModal(prev=>!prev)
    setSelectedHistory(item?item:null)
  }


  



  // api call>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

  const [data,setData] = useState([]);

  const fetchData = async () => {
    props.showLoader();
    await axios.get(`http://localhost:4000/api/history/get-history?month=${selectedMonth}&year=${selectedYear}`,{withCredentials:true}).then((response)=>{
      console.log(response)
      setSelectedAllDetails(response.data.history)
      setData(response.data.history)
    }).catch(err=>{
      console.log(err)
      toast.error(err?.response?.data?.error);
    }).finally(()=>{
      props.hideLoader();
    })
  };



  // 
  const handleClick = async()=>{
    if(studentRoll.trim().length === 0) return toast.error("Please enter Roll no.")
    props.showLoader();
    await axios.get(`http://localhost:4000/api/history/get?roll=${studentRoll}`,{withCredentials:true}).then((response)=>{
      console.log(response)
      setAllRecordsModel(true)
      setSelectedAllDetails(response.data.history)
      // setModal(true)
    }).catch(err=>{
      console.log(err)
      toast.error(err?.response?.data?.error);
    }).finally(()=>{
      props.hideLoader();
    })
  }
  


  return (
    <div className='records'>
      <Link to={'/admin/dashboard'} className='go-back'><ArrowBackIcon sx={{fontSize:35}}/>Back To Dashboard</Link>

      <SearchBox handleClick={handleClick} placeholder={"Search By Roll No."} value={studentRoll}  onChange={onChangeField}/>

      <div className='record-date-block'>
        Select Year
        <div className='record-date-year'>
          {
            listOfYear.map((item,index)=>{
              return(
                <div onClick={()=>setSelectedYear(item)} className={`record-year ${selectedYear===item?'active-stats':null}`}>{item}</div>
              );
            })
          }
        </div>
        Select Month
        <div className='record-date-year'>
          {
              listOfMonths.map((item,index)=>{
                return(
                  <div onClick={()=>setSelectedMonth(item)} className={`record-year ${selectedMonth===item?'active-stats':null}`}>{item}</div>
                );
              })
          }
        </div>
      </div>


      {/*--------------------------*/}
      <div className='manageMedicine-card'>
            <div className='report-form-rows'>
                <div className='report-form-header'>
                    <div className='col-1-rm'>View</div>
                    <div className='col-1-rm'>Student Name</div>
                    <div className='col-2-rm'>Roll No.</div>
                    <div className='col-3-rm'>Date</div>
                </div>
        
        
                <div className='report-form-row-block'>
                    {
                      data.map((item,index)=>{
                        return( 
                          <div className='report-form-row'>
                            <div onClick={()=>{handleOnOpenModal(item )}} className='le'><RemoveRedEyeIcon sx={{cursor:"pointer"}}/></div>
                            <div className='le col-2-rm'>{item?.student?.name}</div>
                            <div className=' col-2-rm'>{item?.student?.roll}</div>
                            <div className='col-3-rm'>{item.createdAt.slice(0, 10).split("-").reverse().join("-")}</div>
                          </div>
                        )
                      })
                    }

                    {
                      data.length===0 && <div className='report-form-row'>
                        <div className=''>No Records yet</div>
                      </div>
                    }
                    
                </div>
            </div>
        </div>


        {/* conditional rendering. */}
        {
          modal && <Modal header="Records" handleClose={onOffModal} children={<RecordModal selectedHistory={selectedHistory} />}/>
        }


        {/* This modal is for when we search by ROLL NO for any student. */}
        {
          allRecordsModel && <Modal header="All Records" handleClose={onOffAllRecords} children={<StudentAllFiles studentAllDetails={selectedAllDetails} />}/>
        }

        <ToastContainer/>
    </div>
  )
}

export default Record

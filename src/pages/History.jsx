import { Paper, Stack, Typography,Button} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { getResumeHistoryAPI } from '../services/allAPIs';
import { deleteResumeHistoryAPI } from '../services/allAPIs';
import { Row } from 'react-bootstrap';

const History = () => {

  const [History,setHistory] = useState([]);
  const getHistory = async()=>{
    const result = await getResumeHistoryAPI()
    setHistory(result.data)
  }
  console.log(History);

  useEffect(()=>{
    getHistory()
  },[])

  const deleteHistory = async (id) =>{
    const result = await deleteResumeHistoryAPI(id);
  }
  


  return (
    <div>
      <Typography variant='h4' my={3} align='center'>
        Resume Downloaded History
      </Typography>
      <Stack sx={{display:'flex',flexDirection:'row',flexWrap:'wrap'}}>
        {
          History.length>0 ?
          History.map((item,index)=>(
            <Paper elevation={7} sx={{ width:400, p: 5, m: 3}}>
          <Button><MdDelete onClick={()=>deleteHistory(item.id)} color='red' fontSize={'26'}/></Button>
          <Typography variant="h6" component="h2" align='center'>
            {item.personalData.name}
          </Typography>
          <Typography variant="subtitle1" color='#2979ff' component="h2" align='center'>
            {item.personalData.jobTitle}
          </Typography>
          <Typography variant='h6' align='center' mb={2}>
            {item.education.course}
          </Typography>
          <Typography variant='body2' align='center' mb={3}>
            {item.personalData.email} | {item.personalData.phonenumber} | {item.personalData.location}
          </Typography>
        </Paper>
          )) : "No History"
        }
      </Stack>
    </div>
  )
}

export default History
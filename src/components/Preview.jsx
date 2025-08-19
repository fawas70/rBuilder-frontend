import React, { useState } from 'react'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { RiFileDownloadLine } from "react-icons/ri"; import { RiFileHistoryLine } from "react-icons/ri";
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Edit from "./Edit"
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas'
import { addResumeHistoryAPI } from '../services/allAPIs';

const Preview = ({ formData, setFormData }) => {
  const [resumeId, setResumeId] = useState("")
  console.log(formData);



  const { personalData, education, experience, skills, summary, id } = formData


  const [dowloadStatus, setDowloadStatus] = useState(false)



// to pass updated data from child to parent
  const [updateData, setUpdateData] = useState(false);


  const downloadPDF = async () => {
    const input = document.getElementById("result") //to get tag with id result
    const canvas = await html2canvas(input, { scale: 2 }) // convert selected html to canvas(sreenshot)
    const imgdata = canvas.toDataURL('image/png') // convert canvas into image url
    // create PDF
    const pdf = new jsPDF("p", "mm", "a4")
    const pdfwidth = pdf.internal.pageSize.getWidth()
    const pdfheight = (canvas.height * pdfwidth) / canvas.width

    pdf.addImage(imgdata, 'PNG', 0, 0, pdfwidth, pdfheight)
    pdf.save("Resume.pdf")

    // history
    try {
      const result = await addResumeHistoryAPI(formData)
      // console.log(result);
      setResumeId(result.data.id)
      setDowloadStatus(true)
    } catch (err) {
      console.log(err);
    }
  }

  const handleUpdateData = (data) => {
    setUpdateData(data);

  };

  return (
    <div>
      <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end", alignItems: "center" }}>
        {dowloadStatus ? (
          <Stack direction={"row"}>
             <Button onClick={downloadPDF}>
              {" "}
              <RiFileDownloadLine className='fs-3' />
              {" "}
              </Button>
              <Edit resumeId={resumeId} onUpdate ={handleUpdateData} />
            <Link href={'./history'}>
              <Button>
                <RiFileHistoryLine className='fs-3' />
                {" "}
                </Button>
            </Link>
           
            
          </Stack>
        ) :(
          <Button onClick={downloadPDF}>{" "}<RiFileDownloadLine className='fs-3' />{" "}</Button>
          )}
      </Stack>
      <Box sx={{
        display: 'flex', flexWrap: 'wrap', '& > :not(style)': {
          m: 1,
          width: 700,
          p: 5,
          mt: 5,
          borderRadius: 2
        },
      }}
      >
        <Paper elevation={7} id="result">
          {
            updateData ? <Typography variant="h3" component="h2" align='center'>
            {updateData.personalData.name}
          </Typography>:
          <Typography variant="h3" component="h2" align='center'>
            {formData.personalData.name}
          </Typography>
          }
          {
            updateData ? <Typography variant="subtitle1" color='#2979ff' component="h2" align='center'>
            {updateData.personalData.jobTitle}
          </Typography> :
          <Typography variant="subtitle1" color='#2979ff' component="h2" align='center'>
            {formData.personalData.jobTitle}
          </Typography>
          }
         {
          updateData ?  <Typography variant='body2' align='center' mb={3}>
            {updateData.personalData.email} | {formData.personalData.phonenumber} | {formData.personalData.location}
          </Typography>: 
           <Typography variant='body2' align='center' mb={3}>
            {formData.personalData.email} | {formData.personalData.phonenumber} | {formData.personalData.location}
          </Typography>
         }
          {
            updateData ?<Typography variant='body2' align='center' mb={3}>
            <Link href={updateData.personalData.github} target="_blank">GitHub</Link> |
            <Link href={updateData.personalData.linkedin} target="_blank" >Linkedin</Link> |
            <Link href={updateData.personalData.portfolio} target="_blank" >Portfolio</Link>
          </Typography>:
          <Typography variant='body2' align='center' mb={3}>
            <Link href={formData.personalData.github} target="_blank">GitHub</Link> |
            <Link href={formData.personalData.linkedin} target="_blank" >Linkedin</Link> |
            <Link href={formData.personalData.portfolio} target="_blank" >Portfolio</Link>
          </Typography>

          }
          {/* summary */}
          <Divider>Summary</Divider>
          {
            updateData ? <Typography variant='body2' align='center' mb={3}>
            {updateData.summary}
          </Typography>:
          <Typography variant='body2' align='center' mb={3}>
            {formData.summary}
          </Typography>
          }
          {/* education */}
          <Divider>Education</Divider>
          {
            updateData ? <Typography variant='h4' align='center' mb={2}>
            {updateData.education.course}
          </Typography>:
           <Typography variant='h4' align='center' mb={2}>
            {formData.education.course}
          </Typography>
          }
          {
            updateData ?<Typography variant='body2' align='center' mb={2}>
            {updateData.education.college} | {updateData.education.university} | {updateData.education.year}
          </Typography>:
          <Typography variant='body2' align='center' mb={2}>
            {formData.education.college} | {formData.education.university} | {formData.education.year}
          </Typography>
          }
          {/* exp */}
          <Divider>Professional Experience</Divider>
          {
            updateData ?<Typography variant='h4' align='center' mb={3}>
            {updateData.experience.jobRole}
          </Typography>:
          <Typography variant='h4' align='center' mb={3}>
            {formData.experience.jobRole}
          </Typography>
          }
          {
            updateData ?<Typography variant='body2' align='center' mb={2}>
            {updateData.experience.company} | {updateData.experience.location} | {updateData.experience.duration}
          </Typography>:
          <Typography variant='body2' align='center' mb={2}>
            {formData.experience.company} | {formData.experience.location} | {formData.experience.duration}
          </Typography>
          }
          {/* skills */}
          <Divider>Skills</Divider>
         {
          updateData ?  <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
            {
              updateData?.skills?.map(item => (
                <div className='mt-3'>
                  <Button variant="contained">{item}</Button>

                </div>))
            }
          </Stack>:
           <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
            {
              skills?.map(item => (
                <div className='mt-3'>
                  <Button variant="contained">{item}</Button>

                </div>))
            }
          </Stack>
         }
        </Paper>
      </Box>
    </div>
  )
}

export default Preview
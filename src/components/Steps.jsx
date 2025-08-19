import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

const Steps = ({ formData, setFormData,setIsFinished }) => {
    console.log(formData);

    const { personalData, education, experience, skills, summary } = formData

    const [inputSkill, setInputSkill] = useState("");//to hold skills from userside

    const suggestions = ["React", "Angular", "MongoDB", "NodeJS"];

    const [activeStep, setActiveStep] = React.useState(0);
    const [completed, setCompleted] = React.useState({});

    const totalSteps = () => {
        return steps.length;
    };

    const completedSteps = () => {
        return Object.keys(completed).length;
    };

    const isLastStep = () => {
        return activeStep === totalSteps() - 1;
    };

    const allStepsCompleted = () => {
        return completedSteps() === totalSteps();
    };

    const handleNext = () => {
        const newActiveStep =
            isLastStep() && !allStepsCompleted()
                ? // It's the last step, but not all steps have been completed,
                // find the first step that has been completed
                steps.findIndex((step, i) => !(i in completed))
                : activeStep + 1;
        setActiveStep(newActiveStep);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleStep = (step) => () => {
        setActiveStep(step);
    };

    const handleComplete = () => {
        setCompleted({
            ...completed,
            [activeStep]: true,
        });
        handleNext();
    };

    const handleReset = () => {
        setActiveStep(0);
        setCompleted({});
    };

    // step content
    const renderStepContent = (step) => {
        switch (step) {
            case 0: return (
                <div>
                    <h3>Personal Details</h3>
                    <div className='d-flex row p-3'>
                        <TextField id="standard-basic" label="Full Name" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, name: e.target.value } })}
                            value={formData.personalData.name} />
                        <TextField id="standard-basic" label="Job Title" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, jobTitle: e.target.value } })}
                            value={formData.personalData.jobTitle} />
                        <TextField id="standard-basic" label="Location" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, location: e.target.value } })}
                            value={formData.personalData.location} />
                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h3>Contact Details</h3>
                    <div className='d-flex row p-3'>
                        <TextField id="standard-basic" label="Email" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, email: e.target.value } })}
                            value={formData.personalData.email} />
                        <TextField id="standard-basic" label="Phone Number" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, phonenumber: e.target.value } })}
                            value={formData.personalData.phonenumber} />
                        <TextField id="standard-basic" label="Git profile" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, github: e.target.value } })}
                            value={formData.personalData.github} />
                        <TextField id="standard-basic" label="Linkedin profile" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, linkedin: e.target.value } })}
                            value={formData.personalData.linkedin} />
                        <TextField id="standard-basic" label="Portfolio" variant="standard"
                            onChange={e => setFormData({ ...formData, personalData: { ...formData.personalData, portfolio: e.target.value } })}
                            value={formData.personalData.portfolio} />
                    </div>
                </div>

            )
            case 2: return (
                <div>
                    <h3>Education</h3>
                    <div className='d-flex row p-3'>
                        <TextField id="standard-basic" label="Course" variant="standard"
                            onChange={e => setFormData({ ...formData, education: { ...formData.education, course: e.target.value } })}
                            value={formData.education.course} />
                        <TextField id="standard-basic" label="College Name" variant="standard"
                            onChange={e => setFormData({ ...formData, education: { ...formData.education, college: e.target.value } })}
                            value={formData.education.college} />
                        <TextField id="standard-basic" label="University" variant="standard"
                            onChange={e => setFormData({ ...formData, education: { ...formData.education, university: e.target.value } })}
                            value={formData.education.university} />
                        <TextField id="standard-basic" label="Year of Passing" variant="standard"
                            onChange={e => setFormData({ ...formData, education: { ...formData.education, year: e.target.value } })}
                            value={formData.education.year} />
                    </div>
                </div>
            )
            case 3: return (
                <div>
                    <h3>Professional Details</h3>
                    <div className='d-flex row p-3'>
                        <TextField id="standard-basic" label="Job or Intership" variant="standard"
                            onChange={e => setFormData({ ...formData, experience: { ...formData.experience, jobRole: e.target.value } })}
                            value={formData.experience.jobRole} />
                        <TextField id="standard-basic" label="Company Name" variant="standard"
                            onChange={e => setFormData({ ...formData, experience: { ...formData.experience, company: e.target.value } })}
                            value={formData.experience.company} />
                        <TextField id="standard-basic" label="location" variant="standard"
                            onChange={e => setFormData({ ...formData, experience: { ...formData.experience, location: e.target.value } })}
                            value={formData.experience.location} />
                        <TextField id="standard-basic" label="Duration" variant="standard"
                            onChange={e => setFormData({ ...formData, experience: { ...formData.experience, duration: e.target.value } })}
                            value={formData.experience.duration} />
                    </div>
                </div>
            )
            case 4: return (
                <div>
                    <h3>Skills</h3>
                    <Box sx={{ width: "100%" }}>
                        <Stack spacing={2}>
                            <TextField id="standard-basic" label="Add Skill" variant="standard"
                                onChange={e => setInputSkill(e.target.value)} />
                            <Button onClick={() => addSkill(inputSkill)} variant='text' sx={{ maxWidth: "40px" }}>Add</Button>
                        </Stack>
                        <div>
                            <h5>Suggestions</h5>
                            {suggestions.map((item, index) => (
                                <Button key={index} onClick={() => addSkill(item)} className='me-3 my-4' variant="outlined" size='small'>
                                    {item}
                                </Button>
                            ))}
                        </div>
                        <div>
                            <h5>Added Skills</h5>
                            {
                                skills.length > 0 ? skills.map(item => (
                                    <span className='btn btn-primary'>{item} <button onClick={() => handleRemoveSkill(item)} className='btn text-light'>X</button></span>
                                )) : ""
                            }
                        </div>
                    </Box>
                </div>
            )
            case 5: return (
                <div>
                    <h3>Professional Summary</h3>
                    <div className='d-flex row p-3'>
                        <TextField
                            id="standard-multiline-static"
                            label="Write a short summary of yourself"
                            multiline
                            rows={4}
                            defaultValue="I'm a professional FullStack Developer with hands-on-experience in react"
                            variant="standard"
                            onChange={e => setFormData({ ...formData, summary: e.target.value })}
                            value={formData.summary}
                        />
                    </div>
                </div>
            )
            default: return null
        }
    }

    const addSkill = (skill) => {
        console.log(skill);
        if (formData.skills.includes(skill)) {
            alert('Skill already exists');
        } else {
            // add new skill to form data
            setFormData(data => ({ ...data, skills: [...data.skills, skill] }))
        }
    }

    const handleAddResume = async () => {
        try {
            const result = await addResumeAPI(formData);
            console.log(result);
            Swal.fire({
                title: 'Sucess',
                text: 'Resume successfully added',
                icon: 'success',
                confirmButtonText: 'Back'
            })
            setIsFinished(true)
        } catch (err) {
            console.log("Error" + err);
        }
    }

    const handleRemoveSkill = (item) => {
        setFormData({ ...formData, skills: skills.filter(skill => skill !== item) })
    }

    return (
        <div>
            <Box sx={{ width: '100%' }}>
                <Stepper nonLinear activeStep={activeStep}>
                    {steps.map((label, index) => (
                        <Step key={label} completed={completed[index]}>
                            <StepButton color="inherit" onClick={handleStep(index)}>
                                {label}
                            </StepButton>
                        </Step>
                    ))}
                </Stepper>
                <div>
                    {allStepsCompleted() ? (
                        <React.Fragment>
                            <Typography sx={{ mt: 2, mb: 1 }}>
                                All steps completed - you&apos;re finished
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Box sx={{ flex: '1 1 auto' }} />
                                <Button onClick={handleReset}>Reset</Button>
                            </Box>
                        </React.Fragment>
                    ) : (
                        <React.Fragment>
                            <Typography sx={{ mt: 2, mb: 1, py: 1 }}>
                                Step {activeStep + 1}
                            </Typography>
                            <Box>
                                {renderStepContent(activeStep)}
                            </Box>
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Button
                                    color="inherit"
                                    disabled={activeStep === 0}
                                    onClick={handleBack}
                                    sx={{ mr: 1 }}
                                >
                                    Back
                                </Button>
                                <Box sx={{ flex: '1 1 auto' }} />
                                <Button onClick={handleNext} sx={{ mr: 1 }}>
                                    Next
                                </Button>
                                <Button>
                                    {activeStep !== steps.length &&
                                        (completed[activeStep] ? (
                                            <Typography variant="caption" sx={{ display: 'inline-block' }}>
                                                Step {activeStep + 1} already completed
                                            </Typography>
                                        ) : (
                                            <Button onClick={handleComplete}>
                                                {completedSteps() === totalSteps() - 1
                                                    ? (
                                                        <Button onClick={handleAddResume}>Finish</Button>
                                                    )
                                                    : 'Complete Step'}
                                            </Button>
                                        ))}
                                </Button>
                            </Box>
                        </React.Fragment>
                    )}
                </div>
            </Box>
        </div>
    )
}

export default Steps
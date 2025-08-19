import { serverURL } from "./serverURL";
import { commonAPI } from "./commonAPI";
// 1. Add resume details ton the server - POST -reqBody
export const addResumeAPI = async(reqBody)=>{
    return await commonAPI('post',`${serverURL}/resumes`,reqBody)
}
// 2 history added to the server -POST,reqbody
export const addResumeHistoryAPI = async(reqBody)=>{
    return await commonAPI('post',`${serverURL}/history`,reqBody)
}
// 3.history added to the server -POST,reqbody
export const getResumeHistoryAPI = async()=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

// delete history from the server  -delete
export const deleteResumeHistoryAPI =  async(id)=>{
    return await commonAPI('delete',`${serverURL}/history/${id}`,"")
} 
// get resume for edit from the server -get ,""
export const getResumeEditHistoryAPI =  async(id)=>{
    return await commonAPI('get',`${serverURL}/history/${id}`,"")
} 
// edit resume history  -put,reqbody
export const updateHistoryAPI =  async(id,reqBody)=>{
    return await commonAPI('put',`${serverURL}/history/${id}`,reqBody)
} 
//import { axiosNoAuth } from "../../config/axiosInstances";
import axios from "axios";
import { axiosAuth, axiosNoAuth } from "../../config/axiosInstances";
import { API_XANO_BASE_URL } from "../../config/api_config";
import { Api_url } from "../../common/api_url";

export function getKnowledgeGraph(authToken,successCallback, errorCallback){
    return async function (dispatch) {
        try {
            let response = await axios.get('https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/skill_graph', {
                headers: {
                    Authorization: `Bearer ${authToken}`
                }
            });
            
            successCallback && successCallback(response.data.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}


export function getCourseGraph(course_id,authToken, successCallback, errorCallback){
    return async function (dispatch) {
        try {
            let response = await axios.get(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/course_graph?course_id=${course_id}`,{  headers: {
                Authorization: `Bearer ${authToken}`
                }
            });
            
            successCallback && successCallback(response.data.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

export function getFocusNodes(authToken , successCallback, errorCallback){
    return async function (dispatch) {
        try {
            let response = await axios.get(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/focused_mode`, {
                headers: {
                    Authorization: `Bearer ${authToken}`
                }
            });
            
            successCallback && successCallback(response.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

export function changeFocusNodes(is_active , updated_object , authToken , successCallback, errorCallback){
    return async function (dispatch) {
        try {
            let response = await axios.post(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/focused_mode`, {is_active , updated_object } , {headers: {
                Authorization: `Bearer ${authToken}`
                }});
            
            successCallback && successCallback(response.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}


export function getNodeCertificate(node_id, node_name,node_type,return_type, authToken , successCallback, errorCallback){
    return async function (dispatch) {
        try {
            if(return_type === 'link'){
                let response = await axios.get(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/certificate`,{ 
                    params: {
                    node_id,
                    node_name,
                    node_type,
                    return_type
                    },
                
                        headers: {
                            Authorization: `Bearer ${authToken}`
                            }
                });
                
                successCallback && successCallback(response.data);
            }
            else{
                let response = await axios.get(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/certificate`,{ 
                    responseType: 'arraybuffer',
                    headers: {
                      'Accept': 'image/jpeg'
                    },
                    params: {
                    node_id,
                    node_name,
                    node_type,
                    return_type
                    },
                    headers: {
                        Authorization: `Bearer ${authToken}`
                        }
                });
                
                successCallback && successCallback(response.data);
            }
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}


export function getUserInfo(auth_token , successCallback, errorCallback){
    return async function (dispatch) {
        try {
            const response =  await axios.get(API_XANO_BASE_URL + Api_url.GetProfileDetails, {
                headers: {
                    Authorization: `Bearer ${auth_token}`
                }
            })
            successCallback && successCallback(response.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

export function getNodeCertificateDetails(node_id, auth_token , successCallback, errorCallback){
    return async function (dispatch) {
        try {
            const response =  await axios.get('https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/certificate_details', {
                params:{
                    node_id
                },
                headers: {
                    Authorization: `Bearer ${auth_token}`
                }
            })
           
            successCallback && successCallback(response.data.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e);
        }
    };
}
export function getAllKGCourses(authToken , successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            let response = await axios.get(
                API_XANO_BASE_URL + Api_url.GetAllCourses, { headers: {
                    Authorization: `Bearer ${authToken}`
                    }
                }
            );
            
            successCallback && successCallback(response.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

export function getSearchNodes(search_text,page, successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            let response = await axiosNoAuth.get('https://xgfy-czuw-092q.m2.xano.io/api:HYL0rVog/kg_nodes/search', {
                params : 
                { 
                search_text 
                ,page
                }
            });
            
            successCallback && successCallback(response.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

export function getSearchNodeData(authToken , node_id , successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            let response = await axios.get(`https://xgfy-czuw-092q.m2.xano.io/api:shorts/knowledge_graph/node`,{
                params : 
                { 
                node_id 
                }
                ,
                headers: {
                    Authorization: `Bearer ${authToken}`
                    }
                
            });
            
            successCallback && successCallback(response.data.data);
        } catch (e) {
            console.error(e);
            errorCallback && errorCallback(e.response.data.message);
        }
    };
}

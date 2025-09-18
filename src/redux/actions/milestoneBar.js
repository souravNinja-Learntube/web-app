import { Api_url } from '../../common/api_url';
import { API_XANO_BASE_URL } from '../../config/api_config';
import { axiosAuth } from '../../config/axiosInstances';

export function getMilestoneData(successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            const response = await axiosAuth.get(API_XANO_BASE_URL + Api_url.GetMilestoneData)
            successCallback && successCallback(response.data)
        } catch (err) {
            errorCallback && errorCallback(err)
        }
    }

}

export function postMilestoneData(model, milestone_goal, successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            const response = await axiosAuth.post(API_XANO_BASE_URL + Api_url.PostUserMilestoneData,{
                model,
                milestone_goal
            })
            successCallback && successCallback(response.data);
        } catch (err) {
            errorCallback && errorCallback(err)
        }
    }
}
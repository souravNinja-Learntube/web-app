import { Api_url } from "../../common/api_url"
import { API_XANO_BASE_URL } from "../../config/api_config"
import { axiosNoAuth } from "../../config/axiosInstances"
import { SET_AVAILABLE_COINS, SET_MARKETPLACE_BANNER } from "./types";

export function getTopTenLeaderBoard(successCallback, errorCallback) {
    return async function (dispatch) {
        try {

            const response = await axiosNoAuth.get(API_XANO_BASE_URL + Api_url.GetTopTenCoinsEarned);

            successCallback && successCallback(response.data)
        } catch (err) {
            console.log(err)
            errorCallback && errorCallback(err)
        }
    }
}

/* 
    reward_name
    coins_deducted
    user_id
*/
export function deductCoinsAndClaimReward(data, successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            const { reward_name, coins_deducted, user_id, available_coins, address, comments } = data;

            const response = await axiosNoAuth.post(API_XANO_BASE_URL + Api_url.DeductAndClaim, {
                reward_name,
                available_coins,
                coins_deducted,
                address,
                comments,
                user_id
            });

            dispatch({ type: SET_AVAILABLE_COINS, payload: (available_coins - coins_deducted) });
            successCallback && successCallback(response.data);
        } catch (err) {
            console.log(err)
            errorCallback && errorCallback(err)
        }
    }
}

// export function setMarketPlaceBannerVisibility(value, successCallback, errorCallback) {
//     return async function (dispatch) {
//         try {
//             dispatch({ type: SET_MARKETPLACE_BANNER, payload: value })
//             successCallback && successCallback();
//         } catch (error) {
//             errorCallback && errorCallback();
//         }
//     }
// }

export function getRecentlyClaimedRewards(successCallback, errorCallback) {
    return async function (dispatch) {
        try {
            const response = await axiosNoAuth.get(API_XANO_BASE_URL + Api_url.GetRecentlyClaimedRewards);
            successCallback && successCallback(response.data);
        } catch (error) {
            errorCallback && errorCallback();
        }
    }
}

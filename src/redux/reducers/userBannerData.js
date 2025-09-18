import { SET_USER_DATA_FOR_BANNER } from '../actions/types';

const initialState = {
    userBannerData: null,
};

export default function (state = initialState, action) {
    switch (action.type) {
        case SET_USER_DATA_FOR_BANNER:
            return {
                ...state,
                userBannerData: action.payload
            }
        default:
            return state;
    }
}
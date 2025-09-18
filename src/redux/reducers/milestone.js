import { SET_MILESTONE_DATA } from "../actions/types";

export default function (state = [], action) {
    switch (action.type) {
        case SET_MILESTONE_DATA:
            return {
                ...state,
                ...action['payload']
            }
        default:
            return state;
    }
}
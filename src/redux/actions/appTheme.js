import { SET_DARK_THEME } from "./types";

export function setDarkTheme(theme) {
    return async function (dispatch) {
        dispatch({
            type: SET_DARK_THEME,
            payload: theme
        });
    }
}
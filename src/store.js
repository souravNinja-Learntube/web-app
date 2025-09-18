import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './redux/reducers';
import { axiosAuthMiddleware } from './config/axiosMiddleware';
import { ENV } from './config/api_config';

const initialState = {};
const middleware = [thunk, axiosAuthMiddleware];

let store;
if (ENV !== "PRODUCTION") {
    store = createStore(
        rootReducer,
        initialState,
        compose(
            applyMiddleware(...middleware),
            window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
        )
    );
} else {
    store = createStore(
        rootReducer,
        initialState,
        compose(
            applyMiddleware(...middleware),
        ))
}
export default store;
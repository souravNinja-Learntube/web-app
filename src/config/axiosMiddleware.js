import { useNavigate } from 'react-router-dom';
import { logout, setExpirationModal } from '../redux/actions/authentication';
import { axiosAuth, axiosNoAuth } from './axiosInstances';

export function axiosAuthMiddleware({ dispatch, getState, navigate }) {
  // const navigate = useNavigate()
  return (next) => (action) => {
    axiosAuth.interceptors.request.use(
      function (config) {
        const id = getState()?.profileDetails?.id;
        config.headers.Authorization = `Bearer ${getState()?.authentication?.user_token
          }`;
        config.params = {
          ...config.params,
          user_id: id ? id : 0,
        };
        return config;
      },
      function (error) {
        return Promise.reject(error);
      }
    );

    axiosAuth.interceptors.response.use(
      (response) => {
        return response
      },
      async function (error) {

        const id = getState()?.profileDetails?.id;
        if (error?.response?.status == 401 && id!==0) {
          await dispatch(logout())
          await dispatch(setExpirationModal(true))
        }

        return Promise.reject(error)
      }
    );

    axiosNoAuth.interceptors.request.use(
      function (config) {
        const id = getState().profileDetails?.id;
        config.params = {
          ...config.params,
          user_id: id ? id : 0,
        };
        return config;
      },
      function (error) {
        return Promise.reject(error);
      }
    );
    next(action);
  };
}

import axios from 'axios';

// define the axios instance with default params
export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// handle token renew with refresh token request
// if refresh token exist call backend, if not return null
const refreshToken = async () => {
    console.log('refresh-token')

    try {
        const response = await api.post('auth/admin/web-refresh');

        return response.data

    } catch (error: any) {
         await forceLogout()
         return
    }
};

// force logout if refreshToken invalid
// handler function to log the user out
const forceLogout = async() =>{

    const res = await api.post('auth/admin/logout');

    return window.location.href = '/login'
}


// intercept the api response for handling token expired and refresh token 
api.interceptors.response.use(
  response => {
    
    return response
  },
  
  async error => {
    console.log('error 401 ',error.response.data)

    const originalRequest = error.config;
    
    if (error.response.status === 401 && error.response.data.message ==='INVALID_TOKEN' && !originalRequest._retry) {
        
        originalRequest._retry = true;

        try {
            
            await refreshToken();

            return api(originalRequest);

        } catch (refreshError) {

            return Promise.reject(refreshError);

        }
    }

    return Promise.reject(error);
  },
);
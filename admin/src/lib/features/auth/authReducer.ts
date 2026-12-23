import { api } from "@/lib/api"
import { AdminLoginDto, AdminType, ApiClientArgsType, AuthState, ResetPasswordDto, SimpleResponse } from "@/types/apiTypes"
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit"

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null
}

// authenticate the admin
export const login = createAsyncThunk<
    AdminType,
    AdminLoginDto,
    {rejectValue: string}
>(
    'auth/login',
    async(body, {rejectWithValue})=>{
        try {

            const {data} = await api.post('auth/admin', body)

            const user ={
                name: data.user.name,
                email: data.user.email,
                telephone: data.user.telephone,
                photoPath: data.user.photoPath
            }

            localStorage.setItem('user', JSON.stringify(user))

            return data.user
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// authenticate the admin
export const resetPassword = createAsyncThunk<
    SimpleResponse,
    ResetPasswordDto,
    {rejectValue: string}
>(
    'auth/login',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('auth/resetPassword', body)

            return response.data
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// get new accessToken with refresh  
export const refreshAuth = createAsyncThunk(
    'auth/refreshAuth',
    async(_, thunkApi)=>{
        try {

            // initialize the config for apiClient arguments
            const config: ApiClientArgsType = {
                method: 'POST',
                endPoint: 'auth/admin/web-refresh',
            }

            const response = await api.post('auth/admin/web-refresh')

            return response.data.user
             
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.message || 'network error')
        }
    }
)

// get new accessToken with refresh  
export const logout = createAsyncThunk(
    'auth/logout',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.post('auth/admin/logout')

            return data.message
             
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},

    extraReducers: (builder) =>{
        builder
            .addCase(login.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(login.fulfilled, (state, action) =>{
                state.loading = false
                state.user = action.payload
            })

            .addCase(login.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default authSlice.reducer
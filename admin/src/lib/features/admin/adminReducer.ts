import { api } from "@/lib/api"
import { AddAdminDto, AdminUserType, AuthState, ResetPasswordDto, SimpleResponse, UpdateAdminDto, UpdateAdminReturn, UserProfileType } from "@/types/apiTypes"
import { createAsyncThunk, createSlice  } from "@reduxjs/toolkit"

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null
}

// add  admin
export const addNewAdmin = createAsyncThunk<
    SimpleResponse,
    AddAdminDto,
    {rejectValue: string}
>(
    'admin/addNewAdmin',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('admin', body)

            return response.data
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

export const updateAdmin = createAsyncThunk<
    UpdateAdminReturn,
    UpdateAdminDto,
    {rejectValue: string}
>(
    'admin/updateAdmin',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.patch('admin/me', body)

            return response.data
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)
// add  admin
export const changeAdminStatus = createAsyncThunk<
    SimpleResponse,
    number,
    {rejectValue: string}
>(
    'admin/addNewAdmin',
    async(param, {rejectWithValue})=>{
        try {

            const response = await api.patch(`admin/${param}`)

            return response.data
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// add  admin
export const getAdmins = createAsyncThunk(
    'admin/getAdmins',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('admin')

            return response.data as {
                success: boolean
                admins: AdminUserType[]
            }
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)


export const getMe = createAsyncThunk(
    'admin/getMe',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('admin/me')

            return response.data as {
                success: boolean
                user: UserProfileType
            }
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const adminSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},

    extraReducers: (builder) =>{
        builder
    }
})

export default adminSlice.reducer
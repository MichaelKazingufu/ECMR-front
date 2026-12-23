import { api } from "@/lib/api"
import { CreateUserDto, DashboardDataType, GetSinglePostReturn,  PostDataType,  PresignedPayload,  RapportsDataTable,  UpdatePostDto, UploadRapportPayload, UsersDataTable  } from "@/utils/types"
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"

const initialState  = {
    users: [],
    loading: false,
    error: null
}

// get the users
export const getDashboardData = createAsyncThunk(
    'dashboard/getUsers',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('dashboard')

            return response.data as DashboardDataType
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const getRapports = createAsyncThunk(
    'dashboard/getRapports',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('rapports')

            return response.data as RapportsDataTable[]
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)
export const getPresignedUrl = createAsyncThunk(
    'dashboard/getPresignedUrl',
    async(presignedPayload: PresignedPayload, {rejectWithValue})=>{
        try {

            const response = await api.post("cloudflare-r2/presigned-url", presignedPayload)

            return response.data as {
                uploadUrl: string 
                key: string
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const getDownloadUrl = createAsyncThunk(
    'dashboard/getDownloadUrl',
    async(id: string, {rejectWithValue})=>{
        try {

            const response = await api.get(`cloudflare-r2/${id}/download`)

            return response.data as {
                downloadUrl: string
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const uploadRapport = createAsyncThunk(
    'dashboard/getRapports',
    async(payload: UploadRapportPayload, {rejectWithValue})=>{
        try {

            const response = await api.post('cloudflare-r2/rapports', payload)

            return response.data as {
                success: boolean
                message: string
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)


const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {},
})

export default dashboardSlice.reducer
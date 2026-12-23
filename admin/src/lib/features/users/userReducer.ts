import { api } from "@/lib/api"
import { CreateStaffDto, CreateUserDto, GetSinglePostReturn,  GetStaffByIdReturn,  NewsUserType,  PostDataType,  SimpleResponse,  StaffDataTable,  UpdatePostDto, UpdateStaffDto, UsersDataTable  } from "@/utils/types"
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"

const initialState  = {
    users: [],
    loading: false,
    error: null
}

// get the users
export const getUsers = createAsyncThunk(
    'users/getUsers',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('users')

            return response.data as {
                success: boolean,
                users: UsersDataTable[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const getStaff = createAsyncThunk(
    'users/getStaff',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('staff')

            return response.data as StaffDataTable[]
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)
export const getStaffById = createAsyncThunk<
    GetStaffByIdReturn,
    string,
    {rejectValue: string}
>(
    'users/getStaffById',
    async(payload: string, {rejectWithValue})=>{
        try {

            const response = await api.get(`staff/${payload}`)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const createStaff = createAsyncThunk<
    {
        succes: true,
        message: string
    },
    CreateStaffDto,
    {rejectValue: string}
>(
    'users/createStaff',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('staff', body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)
export const updateStaff = createAsyncThunk<
    {
        succes: true,
        message: string
    },
    UpdateStaffDto,
    {rejectValue: string}
>(
    'users/updateStaff',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.patch(`staff/${payload.staffId} `, payload.body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const getNewsUsers = createAsyncThunk(
    'users/getUsers',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('news')

            return response.data as {
                users: NewsUserType[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const createNewsUser = createAsyncThunk<
    {
        success: boolean
        message: string
    },
    {
        name: string
        email: string
    },
    { rejectValue: string }
>(
    'users/createNewsUser',
    async(body, { rejectWithValue }) => {
        try {
            const response = await api.post('news', body)

            return response.data
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// update post
export const updatePost = createAsyncThunk<
    {
        success: boolean
        message: string
        post: PostDataType
    },
    {
        postId: string,
        body: UpdatePostDto
    },
    {rejectValue: string}
>(
    'posts/updatePost',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.patch(`posts/${payload.postId}`, payload.body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const deleteStaff = createAsyncThunk<
    {
        success: boolean
        message: string
    },
    string,
    {rejectValue: string}
>(
    'staff/deleteStaff',
    async(staffId, {rejectWithValue})=>{
        try {

            const response = await api.delete(`staff/${staffId}`)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// add new post
export const createUser = createAsyncThunk<
    {
        success: boolean
        message: string
    },
    CreateUserDto,
    {rejectValue: string}
>(
    'users/createUser',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('users', body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// delete  post
export const changeUserStatus = createAsyncThunk<
    {
        success: boolean
        message: string
    },
    string,
    {rejectValue: string}
>(
    'users/changeUserStatus',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.patch(`users/${payload}/status`)

            return response.data
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

export const updateUserRole = createAsyncThunk<
    {
        success: boolean
        message: string
    },
    {
        userId: string
        role: string
    },
    {rejectValue: string}
>(
    'users/updateUserRole',
    async(payload, {rejectWithValue})=>{
        try {
            const response = await api.patch(`users/role/${payload.userId}`, {
                role: payload.role
            })

            return response.data
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// delete  post
export const createNews = createAsyncThunk<
    SimpleResponse,
    {
        subject: string
        content: string
    },
    {rejectValue: string}
>(
    'users/changeUserStatus',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.post("news/send", payload)

            return response.data
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// get single  post
export const getPostById = createAsyncThunk<
    {
        success: boolean
        message: string
        post: GetSinglePostReturn
    },
    string,
    {rejectValue: string}
>(
    'posts/getPostById',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.get(`posts/${payload}`)

            return response.data
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
})

export default userSlice.reducer
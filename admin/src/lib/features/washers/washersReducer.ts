import { api } from "@/lib/api";
import { AddWasherDto, ApiClientArgsType, UpdateWasherDto, WasherDataTable, WasherState, WasherType } from "@/types/apiTypes";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { stat } from "node:fs";

const initialState: WasherState = {
    washers: [],
    washer: undefined,
    loading: false,
    message:'',
    error: null,
    enable: false
}

// function to get all washers
export const getWashers = createAsyncThunk(
    'washer/getWashers',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.get('washers')
            return data.data as WasherDataTable[]
            

        } catch (error : any) {
            console.log('catch from thunk: ', error)
            return thunkApi.rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to get a single washer
export const getSingleWasher = createAsyncThunk<
    WasherType,
    string,
    {rejectValue: string}
>(
    'washer/getSingleWasher',
    async(id, {rejectWithValue})=>{
        try {

            // initialize the config for apiClient arguments
            const config: ApiClientArgsType = {
                endPoint: `washers/${id}`
            }

            const {data} = await api.get(`washers/${id}`) 

            if (!data.success) {
                throw new Error('failed to fetch washer')
            }

            return data.data as WasherType
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to enable washer 
export const enableWasher = createAsyncThunk<
    {
        success: boolean,
        message: string
    },
    string,
    {rejectValue: string}
>(
    'washer/enableWasher',
    async(id, {rejectWithValue})=>{
        try {

            const {data} = await api.patch(`admin/washer/enable/${id}`) 

            return data 
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to change washer status 
export const changeWasherStatus = createAsyncThunk<
    {
        success: boolean,
        message: string
    },
    string,
    {rejectValue: string}
>(
    'washer/changeWasherStatus',
    async(id, {rejectWithValue})=>{
        try {

            const {data} = await api.patch(`admin/washer/status/${id}`) 

            return data 
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to update a washer
export const editWasher = createAsyncThunk<
    {success: boolean, message: string, data: WasherType},
    {id: string, dto: UpdateWasherDto},
    {rejectValue: string}
>(
    'washer/editWasher',
    async(payload, {rejectWithValue})=>{
        try {

            const {data} = await api.patch(`washers/${payload.id}`,payload.dto) 


            if (!data.success) {
                throw new Error(data.message)
            }


            return data
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to update a washer
export const deleteWasher = createAsyncThunk<
    {success: boolean, message: string},
    string,
    {rejectValue: string}
>(
    'washer/deleteWasher',
    async(id, {rejectWithValue})=>{
        try {

            // initialize the config for apiClient arguments
            const config: ApiClientArgsType = {
                endPoint: `washers/${id}`,
                method: 'DELETE'
            }

            const {data} = await api.delete(`washers/${id}`) 


            if (!data.success) {
                throw new Error(data.message)
            }

            return data
            

        } catch (error : any) {
            return rejectWithValue(error.reponse.data.message || 'network error')
        }
    }
)

// function to add a new washer
export const addNewWasher = createAsyncThunk<
    {success: boolean, message: string},
    AddWasherDto,
    {rejectValue: string}
>(
    'washer/addNewWasher',
    async(payload, {rejectWithValue})=>{
        try {

            const {data} = await api.post('admin/washer', payload) 
            
            // console.log('from try thunk : ', response)


            if (!data.success) {
                throw new Error(data.message)
            }

            return data
            

        } catch (error : any) {
            console.log('catch from thunk: ', error)
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const washersSlice = createSlice({
    name: 'washers',
    initialState,
    reducers:{
    },

    extraReducers: (builder) =>{
        builder
            .addCase(getWashers.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getWashers.fulfilled, (state, action) =>{
                state.loading = false
                state.washers = action.payload
            })

            .addCase(getWashers.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(getSingleWasher.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getSingleWasher.fulfilled, (state, action) =>{
                state.loading = false
                state.washer = action.payload
            })

            .addCase(getSingleWasher.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(editWasher.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(editWasher.fulfilled, (state, action) =>{
                state.loading = false
                state.washer = action.payload.data
                state.message = action.payload.message
            })

            .addCase(editWasher.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(deleteWasher.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(deleteWasher.fulfilled, (state, action) =>{
                state.loading = false
                state.washer = undefined
                state.message = action.payload.message
            })
            .addCase(deleteWasher.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(addNewWasher.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(addNewWasher.fulfilled, (state, action) =>{
                state.loading = false
                state.message = action.payload.message
            })

            .addCase(addNewWasher.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default washersSlice.reducer
import { api } from "@/lib/api";
import { ApiClientArgsType, ClientDataTable, ClientOtpReturnType, ClientOtpType, ClientState, GetClientType } from "@/types/apiTypes";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: ClientState = {
    clients: [],
    client: undefined,
    loading: false,
    error: null
}

// function to get all clients
export const getClients = createAsyncThunk(
    'client/getClients',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.get('admin/clients') 

            if (!data.success) {
                throw new Error('failed to fetch clients')
            }

            return data.data as ClientDataTable[]
            

        } catch (error : any) {
            return thunkApi.rejectWithValue(error.response.data.message || 'network error')
        }
    }
)
// function to get all clients
export const getOtp = createAsyncThunk(
    'client/getOtp',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.get('admin/otp') 

            return data.clients as ClientOtpType[]
            

        } catch (error : any) {
            return thunkApi.rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to get a single client
export const getSingleClient = createAsyncThunk<
    GetClientType,
    string,
    {rejectValue: string}
>(
    'client/getSingleClient',
    async(id, {rejectWithValue})=>{
        try {

            const {data} = await api.get(`clients/${id}`) 

            return data.data as GetClientType
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const clientsSlice = createSlice({
    name: 'clients',
    initialState,
    reducers:{},

    extraReducers: (builder) =>{
        builder
            .addCase(getClients.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getClients.fulfilled, (state, action) =>{
                state.loading = false
                state.clients = action.payload
            })

            .addCase(getClients.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(getSingleClient.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getSingleClient.fulfilled, (state, action) =>{
                state.loading = false
                state.client = action.payload
            })

            .addCase(getSingleClient.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default clientsSlice.reducer
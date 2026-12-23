import { api } from "@/lib/api"
import { AuthState, CategoryDataTable, CategoryState, LoginDto, LoginResponse, UserType } from "@/utils/types"
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"

const initialState: CategoryState = {
    categories: [],
    loading: false,
    error: null
}

// get the categories
export const getCategories = createAsyncThunk(
    'categories/getCategories',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('categories')

            return response.data as {
                success: boolean,
                categories: CategoryDataTable[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// add new categories
export const createCategory = createAsyncThunk<
    {
        success: boolean
        message: string
        category: CategoryDataTable
    },
    string,
    {rejectValue: string}
>(
    'categories/createCategory',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('categories', {name: body})

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

const categorySlice = createSlice({
    name: 'categories',
    initialState,
    reducers: {},

        extraReducers: (builder) =>{
            builder
                .addCase(getCategories.pending, (state) =>{
                    state.loading = true
                    state.error = null
                })

                .addCase(getCategories.fulfilled, (state, action) =>{
                    state.loading = false
                    state.categories = action.payload.categories
                })

                .addCase(getCategories.rejected, (state, action) =>{
                    state.loading = false
                    state.error = action.payload as string
                })
                
        }
})

export default categorySlice.reducer
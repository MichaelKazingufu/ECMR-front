import { api } from "@/lib/api"
import { AuthorDataTable, AuthorState,  CategoryDataTable, GetAuthorType } from "@/utils/types"
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"

const initialState: AuthorState = {
    authors: [],
    categories: [],
    data: [],
    loading: false,
    error: null
}

// get the categories
export const getAuthors = createAsyncThunk(
    'authors/getAuthors',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('authors')

            return response.data as {
                success: boolean,
                authors: GetAuthorType[],
                categories: {
                    id: string
                    name: string
                }[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// get the categories
export const getAllAuthors = createAsyncThunk(
    'authors/getAllAuthors',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('authors/all')

            return response.data as {
                success: boolean,
                authors: AuthorDataTable[]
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

const authorSlice = createSlice({
    name: 'authors',
    initialState,
    reducers: {},
    extraReducers: (builder) =>{
        builder
            .addCase(getAllAuthors.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getAllAuthors.fulfilled, (state, action) =>{
                state.loading = false
                state.data = action.payload.authors
            })

            .addCase(getAllAuthors.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            
    }
})

export default authorSlice.reducer
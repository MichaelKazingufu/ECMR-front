import { api } from "@/lib/api"
import { BlogState,  BlogType,  CreateCommentDto,  CreateCommentReturn,  GetSinglePostReturn,  PostDataType } from "@/utils/types"
import { createAsyncThunk, createSlice, isRejectedWithValue, PayloadAction } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"

const initialState: BlogState = {
    blogs: [],
    popularPosts: [],
    loading: false,
    error: null,
    comments: []
}

// get text posts
export const getTextBlogs = createAsyncThunk(
    'posts/getTextBlogs',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('blogs/publication')

            return response.data as {
                success: boolean,
                posts: BlogType[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)
export const getReviewBlogs = createAsyncThunk(
    'posts/getReviewBlogs',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('blogs/presse')

            return response.data as {
                success: boolean,
                posts: BlogType[]
            }
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// get text posts
export const getHomeBlogs = createAsyncThunk(
    'posts/getHomeBlogs',
    async(_, {rejectWithValue})=>{
        try {

            const response = await api.get('blogs')

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// get the posts
export const createComment = createAsyncThunk<
    CreateCommentReturn,
    CreateCommentDto,
    {rejectValue: string}
>(
    'posts/getTextBlogs',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('comments', body)
            console.log(response)

            return response.data.comment 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)


const blogSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        setPopularPosts: (state, action: PayloadAction<BlogType[]>)=>{
            state.popularPosts = action.payload
        },
        setComments: (state, action: PayloadAction<CreateCommentReturn[]>)=>{
            state.comments = action.payload
        }
    },

    extraReducers: (builder) =>{
        builder
            .addCase(createComment.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(createComment.fulfilled, (state, action) =>{
                state.loading = false
                state.comments.unshift(action.payload) 
            })

            .addCase(createComment.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            
    }
})

export const {setPopularPosts, setComments} = blogSlice.actions
export default blogSlice.reducer
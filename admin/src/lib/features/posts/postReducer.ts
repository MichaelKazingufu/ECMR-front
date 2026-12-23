import { api } from "@/lib/api"
import {CreatePostDto, GetSinglePostReturn, PostDataType, PostState, UpdatePostDto} from "@/utils/types"
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { getErrorMessage } from "@/utils/helpers"
import { PostType } from "@/utils/enums"

const initialState: PostState = {
    posts: [],
    loading: false,
    error: null
}

// get the posts
export const getPosts = createAsyncThunk(
    'posts/getPosts',
    async(id: PostType, {rejectWithValue})=>{
        try {

            const response = await api.get(`posts/${id}`)

            return response.data as {
                success: boolean,
                posts: PostDataType[]
            }
             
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
// update post
export const publishPost = createAsyncThunk<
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
    'posts/publishPost',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.patch(`posts/publish/${payload.postId}`, payload.body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)
// add new post
export const createPost = createAsyncThunk<
    {
        success: boolean
        message: string
        post: PostDataType
    },
    CreatePostDto,
    {rejectValue: string}
>(
    'posts/createPost',
    async(body, {rejectWithValue})=>{
        try {

            const response = await api.post('posts', body)

            return response.data 
             
        } catch (error: unknown) {
            return rejectWithValue(getErrorMessage(error, "network error"))
        }
    }
)

// delete  post
export const deletePost = createAsyncThunk<
    {
        success: boolean
        message: string
        postId: string
    },
    string,
    {rejectValue: string}
>(
    'posts/deletePost',
    async(payload, {rejectWithValue})=>{
        try {

            const response = await api.delete(`posts/${payload}`)

            return {
                success: response.data.success,
                message: response.data.message,
                postId: payload
            } 
             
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

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},

    extraReducers: (builder) =>{
        builder
            .addCase(getPosts.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getPosts.fulfilled, (state, action) =>{
                state.loading = false
                state.posts = action.payload.posts
            })

            .addCase(getPosts.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })

            .addCase(createPost.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(createPost.fulfilled, (state, action) =>{
                state.loading = false
                state.posts.unshift(action.payload.post)  
            })

            .addCase(createPost.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(publishPost.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(publishPost.fulfilled, (state, action) =>{
                state.loading = false

                const { id, status  } = action.payload.post

                const post = state.posts.find(post => post.id === id);

                if (post) {
                    post.status = status;
                }
            })

            .addCase(publishPost.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(deletePost.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(deletePost.fulfilled, (state, action) =>{
                state.loading = false

                state.posts = state.posts.filter(
                    post => post.id !== action.payload.postId
                );
            })

            .addCase(deletePost.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            
    }
})

export default postSlice.reducer
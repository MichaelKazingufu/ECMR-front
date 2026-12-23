import { configureStore } from "@reduxjs/toolkit"
import clientsSlice from './features/clients/clientsReducer'
import authSlice from './features/auth/authReducer'
import dashboardSlice from './features/dashboard/dashboardReducer'
import adminSlice from './features/admin/adminReducer'
import categorySlice from './features/categories/categoryReducer'
import postSlice from './features/posts/postReducer'
import washerSlice from './features/washers/washersReducer'

export const makeStore = ()=>{
    return configureStore({
        reducer:{
            clients: clientsSlice,
            auth: authSlice,
            dashboard: dashboardSlice,
            admin: adminSlice,
            categories: categorySlice,
            posts: postSlice,
            washers: washerSlice
        }
    })
}

//infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// infer ther RootState and AppDispatch types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
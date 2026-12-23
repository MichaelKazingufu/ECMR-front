import { ContentType, PostStatus, PostType, Role } from "../enums"


export type AuthState = {
    user: UserType | null,
    loading: boolean,
    error: null | string
}

export type UserType = {
    name: string
    email: string
    photoPath: string | undefined
    role: Role
}

export type LoginDto = {
    email: string
    password: string
}

export type LoginResponse = {
    success: boolean
    user: UserType
}

//type for client dataTable
export type PostDataTable = {
    id: string
    title: string
    comments: number,
    views: number
    author: string
    status: PostStatus
    createdAt: string
    publishedAt: string
}

export type CategoryDataTable = {
    id: string
    name: string
    email: string
    posts: number
    createdAt: string
}

export type AuthorDataTable = {
    id: string
    name: string
    email: string
    photo: string
    posts: number
    createdAt: string
}

export type CategoryState = {
    error: null | string
    loading: boolean
    categories: CategoryDataTable[] 
}

export type BlogState = {
    error: null | string
    loading: boolean
    blogs: PostDataType[] 
    popularPosts: BlogType[]
    comments: CreateCommentReturn[]
}

export type PostDataType = {
    id: string,
    title: string,
    comments: number,
    status: PostStatus,
    views: number,
    author: string
    createdAt: string,
    publishedAt: string
}

export interface CreatePostDto{
    title: string
    content: string
    contentType: ContentType
    postType: PostType
    categoryId: string
    thumbnail: string
}

export interface UpdatePostDto{
    title?: string
    content?: string
    contentType?: ContentType
    categoryId?: string
    thumbnail?: string
}

export type AuthorDto = {
    name?: string;
    email?: string;
    bio?: string;
    userId?: string;
    photoPath?: string;
    twitter?: string;
    linkedin?: string;
    whatsapp?: string;
}

export type GetAuthorType = {
    id: string
    name: string
    email: string
}

export type AuthorState = {
    error: string | null
    loading: boolean
    authors: GetAuthorType[]
    data: AuthorDataTable[]
    categories: {
        id: string
        name: string
    }[]
}

export type GetSinglePostReturn = {
    id: string,
    title: string,
    category: CategoryDataTable
    categories: CategoryDataTable[]
    status: PostStatus,
    contentType: ContentType
    content: string
    author: AuthorType,
    authors: AuthorType[]
}

export type AuthorType = {
    id: string
    name: string
    linkedin: string
    twitter: string
    whatsapp: string
}

export type BlogType = {
    id: string ,
    title: string,
    summary: string
    thumbnail: string,
    publishedAt: string,
    views: number,
    content: string
    comments: CreateCommentReturn[],
    category: string,
    slug: string
    author: {
        name: string,
        email: string,
        photo: string
    }
}

export type ClientGetSinglePostReturn = {
    success: boolean
    post: BlogType
    posts: BlogType[]
}

export interface CreateCommentReturn extends CreateCommentDto{
    id: string
    createdAt: string
}

export type CreateCommentDto = {
    postId: string
    name: string
    content: string
}

export type UsersDataTable = {
  id: string
  name: string,
  email: string,
  role: string,
  isActive : boolean,
  createdAt: string
}

export type CreateUserDto = {
  name: string
  email: string
}

export type DashboardDataType ={
  totalUsers: number
  admins : number,
  publications: number,
  presse: number,
  videoPosts : number,
  reports: number,
  categories : number
  subscribers: number
}

export type NewsUserType = {
    name: string
    email: string
    createdAt :string
} 

export type StaffDataTable = {
    id: string
    name :string
    email: string
    photoPath: string
    poste: string
    isActive: boolean
    createdAt: string
}

export type CreateStaffDto = {
    name: string
    poste: string
    photoPath: string | undefined
    twitter?: string
    linkedin?: string
    facebook?: string
}

export type UpdateStaffDto = {
    staffId: string
    body:{
        name?: string
        poste?: string
        photoPath?: string
        twitter?: string
        linkedin?: string
        facebook?: string
    }
}

export type GetStaffByIdReturn = {
    id: string
    name: string
    poste: string
    linkedin: string
    twitter: string
    facebook: string 
    photoPath: string
    fileKey: string
}

export type RapportsDataTable={
    id: string
    fileName: string
    fileKey?: string
    url: string
    mimeType: string
    size: string | number
    createdAt: string
}

export type UploadRapportPayload = {
    fileName     : string   
    fileKey      : string
    url          : string
    mimeType     : string
    size         : number
}

export type PresignedPayload = {
    fileKey?: string
    fileName: string
    contentType: string
    payload: "report" | "image"
}

export type UserProfileType = {
    name: string
    photoPath: string
    email: string
    telephone: string
    createdAt: string
    updatedAt: string
}

export type ResetPasswordDto = {
    oldPassword: string
    newPassword: string
}

export type ForgotPasswordDto = {
    email: string
}

export type SimpleResponse = {
    success: boolean
    message: string
}

export type UpdateAdminDto = {
    name?: string
    email?: string
    photoPath?: string
}

export type UpdateAdminReturn = {
    success: boolean
    message: string
    user: UserProfileType
}

export type PostState = {
    posts: PostDataType[]
    loading: boolean
    error: null | string
}

import { NetworkEnum, OrderStatus, PaymentStatus, Role } from "@/enums"
import { string } from "zod"


// type for apiClient arguments
export interface ApiClientArgsType {
    endPoint: string,
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE',
    body?: UpdateWasherDto
}

//type for washer dataTable
export interface WasherDataTable extends WasherType {
        orders: number | null
    }

// type for washer state
export interface WasherState{
    washers: WasherDataTable[]
    washer: WasherType | undefined,
    loading: boolean
    error: string | null 
    message: string
    enable: boolean
}

// type for single client
export type ClientType = {
    id: number
    name: string
    telephone: string
    photoPath: string | null
    sexe: string
    createdAt: string
}

//type for client dataTable
export interface ClientDataTable extends ClientType {
    orders: number | null
}

// type for client state
export interface ClientState{
    clients: ClientDataTable[]
    client: GetClientType | undefined
    loading: boolean
    error: string | null 
}

// type for a single washer
export interface WasherType{
    id: string,
    name: string,
    telephone: string,
    email: string,
    adresse: string,
    isActive: boolean,
    sexe: string,
    status: string
    photoPath: null | string
    createdAt: string,
    updatedAt: string
}

// type for a updated dto for washer
export interface UpdateWasherDto{
    name?: string,
    phone?: string,
    email?: string,
    adresse?: string,
    isActive?: boolean,
    sexe?: string,
    statusId?: number
    photo?: string
}

// type for add new washer  dto 
export interface AddWasherDto{
    name: string,
    telephone: string,
    email?: string,
    adresse: string,
    sexe: string,
}

// type for orders state
export interface OrderState extends OrdersType{
    loading: boolean
    error: string | null 
    message: string
}

export type OrdersType = {
    total: string
    completed: string
    pending: string
    cancelled: string
    orders: OrderType[]
    nextCursor: number | null
    hasMore: boolean
}

// type for a single order
export interface OrderType{
    id: string
    orderId: string,
    total: string,
    reason: string,
    status: {
        id: string
        value: string
    }
    createdAt: string,
    updatedAt: string,
    client: ClientType,
    washer: WasherType,
    payment: null
}

// type for auth state
export interface AuthState {
    user: AdminType | null
    loading: boolean
    error: string | null
}

export type AdminType = {
    name: string
    telephone: string
    photoPath: string | null,
    email: string
    createdAt: string,
    updatedAt: string
}

// type for argument in admin login
export type AdminLoginDto = {
    email: string
    password: string
}

// type for single client dashboard
export interface GetClientType extends ClientType  {
    completed: string
    cancelled: string
    clientOrders: ClientOrderType[] | []
}

// orders that belongs to a single client 
export type ClientOrderType = {
    orderId: string,
    vehicle?: string,
    total: string,
    reason: string,
    status: {
        id: number
        value: OrderStatus
    },
    payementMethod: {
        name: string
    },
    createdAt: string,
    updatedAt: string,
    acceptedAt : string,
    arrivedAt : string,
    startedAt : string,
    finishedAt : string,
    clientConfirmAt : string,
    paidAt : string,
    completedAt : string,
    cancelledAt : string,
    washer: WasherType
    items:{
        id: number
        vehiculeId: number
        subTotal: number
        service:{
            name: string
        }[]
    }[]
}

//type for pricing state
export interface PricingState{
    loading: boolean
    error: string | null
    pricings: PriceType[]
}

export type PriceType = {
    id: string
    name: string
    description: string[]
    price: number
}

export type EditPricingDto = {
    name?: string
    description?: string
    price?: number
}

//type for dashboard state
export interface DashboardState{
    loading: boolean
    error: string | null
    orderPie: DashboardType | null
} 

export interface PrivacyState{
    loading: boolean
    fetching: boolean
    error: string | null
    content: string | null
}

export type SubmitPrivacyDto = {
    content: string
}

export type PrivacyContentResponse = {
    id: number
    content: string
    updatedAt: Date
}

export type DashboardType = {
    indicator: IndicatorPieType
    metrics: MetricsType
    serviceChart: ServiceChart
}

export type  ServiceChart = {
    complet: number,
    exterieur: number,
    interieur: number,
    moteur: number
}
export type IndicatorPieType = {
    totalOrders: number,
    completedOrders: number,
    pendingOrders: number,
    cancelledOrders: number
    otherOrders: number
}
export type MetricsType = {
    revenue: number,
    totalOrders: number
    washersCount: number
    clientsCount: number
}

export type ClientOtpReturnType = {
    success: boolean
    clients: ClientOtpType[]
}

export interface ClientOtpType {
    id: string,
    name: string
    telephone: string
    photoPath: string
    otp: string
    attemps: string
    used: boolean
    expiredAt : string
    createdAt: string
}

export type ResetPasswordDto = {
    oldPassword: string
    newPassword: string
}

export type AddAdminDto = {
    name: string
    email: string
    telephone: string
    role: Role
}

export type UpdateAdminDto = {
    name?: string
    email?: string
    telephone?: string
}

export type UpdateAdminReturn = {
    success: boolean
    message: string
    user: UserProfileType
}

export type SimpleResponse = {
    success: boolean
    message: string
}

export type AdminUserType = {
    id: number,
    name: string,
    email: string,
    photoPath: string,
    createdAt: string,
    isActive: boolean,
    role: Role 
}

export type UserProfileType = {
    name: string
    photoPath: string
    email: string
    telephone: string
    createdAt: string
    updatedAt: string
}

export type ExportPayloadType = "orders" | "clients" | "washers"

export interface PaiementStateType extends PaiementDataType{
    loading: boolean,
    error: string | null,
}

export interface PaiementDataType{
    totalRevenue: number,
    totalPayments: number,
    successPayments: number,
    failedPayments: number,
    pendingPayments: number,
    payments: PayementsType[]
}

export type PayementsType = {
    id: string,
    transactionId: string
    amount: number
    currency: string
    statusId: PaymentStatus
    paymentMethod: NetworkEnum
    date: string
    client: {
        name: string
        telephone: string
        email: string
        photoPath: string | null
    }
}
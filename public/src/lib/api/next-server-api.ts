import { notFound } from "next/navigation"
import type { ReportDocument } from "@/types/external-content"

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export const getActualites = async ()=>{
    try {
        const response = await fetch(`${API_URL}/blogs/all/ACTUALITE`,{
            cache: "no-store",
        })
        console.log(response)

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getHistoires = async ()=>{
    try {
        const response = await fetch(`${API_URL}/blogs/all/HISTOIRE`,{
            cache: "no-store",
        })

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getReviews = async ()=>{
    try {
        const response = await fetch(`${API_URL}/blogs/presse`)

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getVideos = async ()=>{
    try {
        const response = await fetch(`${API_URL}/blogs/video`)

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getDownloadUrl = async (id: string)=>{
    try {
        const response = await fetch(`${API_URL}/cloudflare-r2/${id}/download`,{
            credentials: 'include'
        })

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 
export const getRapports = async (): Promise<ReportDocument[]>=>{
    try {
        const response = await fetch(`${API_URL}/rapports`,{
            credentials: 'include',
            cache: "no-store"
        })

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 
export const getSingleTextPost = async (id: string)=>{
    try {
        const response = await fetch(`${API_URL}/blogs/${id}`,{
            credentials: 'include'
        })

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getSingleVideoPost = async (id: string)=>{
    try {
        const response = await fetch(`${API_URL}/blogs/video/${id}`,{
            credentials: 'include'
        })

        if(!response.ok){
            notFound()
        }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 

export const getHomeData = async ()=>{
    try {
        const response = await fetch(`${API_URL}blogs/`)

        if(!response.ok){
            // notFound()
            return {
                posts: [],
                teams: []
            }
        }

        return await response.json()
    } catch (error) {
        // notFound()
    }
} 
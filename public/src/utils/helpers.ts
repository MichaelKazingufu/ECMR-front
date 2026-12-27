// import { BlogType } from "./types"

import { NewsArticle } from "@/types/external-content"

// transform the name to avatar fallback
export function getAvatarFallback(name: string){
    if(!name) return "?"

    const parts = name.trim().split(" ").filter(Boolean)

    if(parts.length === 1){
        return parts[0].charAt(0).toUpperCase()
    }

    return (
        parts[0].charAt(0) + 
        parts[1].charAt(0)
    ).toUpperCase()
}

// play success sound
export function playSound(payload: 'success' | 'fail' | 'notification'){
    if (payload === 'success') {
        const audio = new Audio("/sounds/success.wav")
        audio.play()
    }
    if (payload === 'fail') {
        const audio = new Audio("/sounds/fail.wav")
        audio.play()
    }
    if (payload === 'notification') {
        const audio = new Audio("/sounds/notification.wav")
        audio.play()
    }
}

// remove empty entries in data object before api call
export function cleanData<T extends Record<string, unknown>>(data: T): Partial<T> {
    const result: Partial<T> = {}

    for (const key of Object.keys(data) as Array<keyof T>) {
        if (data[key] !== "" && data[key] != null) {
            result[key] = data[key]
        }
    }

    return result
}

// format date from ISO to more readable date
export function dateFormater(date: string | Date, locale = "en-GB"){
    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    }).format(new Date(date))
}

export function getErrorMessage(error: unknown, fallback = "something went wrong!"): string {
  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object") {
    const details = error as {
      error?: unknown;
      message?: unknown;
      response?: { data?: { message?: unknown } };
    };

    if (typeof details.response?.data?.message === "string") {
      return details.response.data.message;
    }
    if (typeof details.error === "string") {
      return details.error;
    }
    if (typeof details.message === "string") {
      return details.message;
    }
  }
  return fallback
}

// export function getPopular(posts: BlogType[]){
//     const topPosts = posts
//         .sort((a, b) => b.views - a.views)
//         .slice(0, 4);

//     return topPosts    
// }

export function getRecents(posts: NewsArticle[], popular: NewsArticle[]){
    const filtered = posts.filter(item =>
        !popular.some(smallItem => smallItem.id === item.id)
    );

    return filtered    
}
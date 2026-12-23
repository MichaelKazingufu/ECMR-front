export const getUser = ()=>{
    const user = localStorage.getItem('user')

    if(user){
        const data = JSON.parse(user)

        return data
    }

    return null
}
type User = {
    name: string,
    active: boolean
}
export function createUser(name: string) {
    let User = {
        name:name,
        active:true
    }
    return User
}
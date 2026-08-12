import type { User } from "../types/user";
import {api} from "./axios"

export async function login(email: string, password: string){
    const {data} = await api.post("/auth/login", {email, password})
    return data
}

export async function getMe(): Promise<User> {
    const {data} = await api.get("/users/me")
    return data
}

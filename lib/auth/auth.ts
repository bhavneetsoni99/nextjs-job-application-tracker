import {betterAuth} from "better-auth"
import { mongodbAdapter } from "better-auth/adapters/mongodb"
import { MongoClient } from "mongodb"
import { redirect } from "next/navigation"
import { headers } from "next/headers"
import {initializeUserBoard} from "../init-user-board"

const mongodbUri = process.env.MONGODB_URI
if (!mongodbUri) {
    throw new Error("MONGODB_URI environment variable is required")
}

const client = new MongoClient(mongodbUri)
const db = client.db()

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client
    }),
    session:{
        cookieCache:{
            enabled: true,
            maxAge: 60 *60
        }
    },
    emailAndPassword: { 
        enabled: true,
    },
    databaseHooks:{
        user:{
            create:{
                after: async (user: { id: string }) => {
                    if(user.id){
                        await initializeUserBoard(user.id)
                    }
                     
                }
            }
        }
    },
    trustedOrigins: ["http://localhost:3000", "https://job-application-tracker-kmda.onrender.com/"],
})

export async function getSession(){
    const result = await auth.api.getSession({
        headers: await headers()
    })
    return result
}

export async function signOut(){
    const result = await auth.api.signOut({
        headers: await headers()
    });
    if(result.success){
        redirect("/sign-in")
    }
}

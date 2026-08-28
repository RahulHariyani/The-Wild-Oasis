import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { getGuest,insertGuest } from "./data-service";

const authConfig = {
    providers: [
        Google({
            clientId:process.env.AUTH_GOOGLE_ID,
            clientSecret:process.env.AUTHGOOGLE_SECRET
        })
    ],
    callbacks: {
        authorized({auth,request}){
            return !!auth?.user;
        },
        async signIn({user,account,profile}){
            const existinguser = await getGuest(user.email);
            if(!existinguser){
                await insertGuest(user)
            }

            return true
        },
        async session({session, user}){
            const guestemail = await getGuest(session.user.email)
            session.user.GuestEmail = guestemail
            return session;
        }
    },
    pages: {
        signIn: "/signIn",
       // signOut: "/signOut"
    }
}

export const {auth, signIn, signOut, handlers:{GET,POST}} = NextAuth(authConfig)
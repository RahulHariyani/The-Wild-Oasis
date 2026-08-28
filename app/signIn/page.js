import { signIn } from "@/app/_lib/auth"

const SignIn = () =>{

    return(
        <div className="flex flex-col items-center justify-center gap-8 py-20 min-h-[60vh]">
            <h1 className="text-3xl md:text-4xl font-semibold text-primary-100 text-center text-balance">
                Please sign in to access the application
            </h1>
            <form
                action={async () => {
                    "use server";
                    await signIn("google", { redirectTo: "/guestarea" });
                }}
            >
                <button className="flex items-center gap-4 rounded-lg border border-primary-700 bg-primary-900 px-8 py-4 text-lg font-medium text-primary-100 hover:bg-primary-800 hover:border-accent-500 transition-colors">
                    <img
                        src="https://authjs.dev/img/providers/google.svg"
                        alt="Google logo"
                        className="h-6 w-6"
                    />
                    Continue with Google
                </button>
            </form>
        </div>
    )
}

export default SignIn
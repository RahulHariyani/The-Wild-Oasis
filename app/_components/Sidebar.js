

import { signOut } from "@/app/_lib/auth"
import Link from "next/link"

const Sidebar = () => {

    return (
        <form
            action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
            }}
        >
            <div className="flex h-full flex-col justify-between rounded-lg border border-primary-800 bg-primary-900 p-4">
                <div className="top-section">
                    <ul className="flex flex-col gap-1">
                        <li>
                            <Link href="/guestarea" className="block rounded-md px-4 py-3 text-primary-200 hover:bg-primary-800 hover:text-accent-400 transition-colors">Home</Link>
                        </li>
                        <li>
                            <Link href="/guestarea/reservation" className="block rounded-md px-4 py-3 text-primary-200 hover:bg-primary-800 hover:text-accent-400 transition-colors">Reservation</Link>
                        </li>
                        <li>
                            <Link href="/guestarea/profile" className="block rounded-md px-4 py-3 text-primary-200 hover:bg-primary-800 hover:text-accent-400 transition-colors">Profile</Link>
                        </li>
                    </ul>
                </div>
                <div className="bottom-section mt-6 border-t border-primary-800 pt-4">
                    <button type="submit" className="block w-full text-left cursor-pointer rounded-md px-4 py-3 text-primary-200 hover:bg-primary-800 hover:text-accent-400 transition-colors">Sign Out</button>
                </div>
            </div>
        </form>
    )
}

export default Sidebar
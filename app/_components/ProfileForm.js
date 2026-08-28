import { auth } from "../_lib/auth"
import {updateProfile} from "@/app/actions/serveractions"
import FormButton from "./FormButton";

const ProfileForm = async () =>{

    const session = await auth();

    return(
        <form className="flex flex-col gap-5 rounded-lg border border-primary-800 bg-primary-900 p-8" action={updateProfile}>
            <div className="flex flex-col gap-2">
                <label htmlFor="guestName" className="text-sm font-medium text-primary-300">Guest Name:</label>
                <input type="text" id="guestName" name="guestName" defaultValue={session.user.GuestEmail.Name} required
                    className="rounded-md border border-primary-700 bg-primary-800 px-4 py-3 text-primary-100 focus:border-accent-500 focus:outline-none" />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="Country" className="text-sm font-medium text-primary-300">Country:</label>
                <input type="text" id="Country" name="Country" defaultValue={session.user.GuestEmail.Country}
                    className="rounded-md border border-primary-700 bg-primary-800 px-4 py-3 text-primary-100 focus:border-accent-500 focus:outline-none" />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="Address" className="text-sm font-medium text-primary-300">Address:</label>
                <input type="text" id="Address" name="Address" defaultValue={session.user.GuestEmail.Address}
                    className="rounded-md border border-primary-700 bg-primary-800 px-4 py-3 text-primary-100 focus:border-accent-500 focus:outline-none" />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="Nationality" className="text-sm font-medium text-primary-300">Nationality:</label>
                <input type="text" id="Nationality" name="Nationality" defaultValue={session.user.GuestEmail.Nationality}
                    className="rounded-md border border-primary-700 bg-primary-800 px-4 py-3 text-primary-100 focus:border-accent-500 focus:outline-none" />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="Email" className="text-sm font-medium text-primary-300">Email:</label>
                <input type="text" id="Email" name="Email" required defaultValue={session.user.email}
                    className="rounded-md border border-primary-700 bg-primary-800 px-4 py-3 text-primary-100 focus:border-accent-500 focus:outline-none" />
            </div>

            <FormButton />
        </form>
    )
}

export default ProfileForm
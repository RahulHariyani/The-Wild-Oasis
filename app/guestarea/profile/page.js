import ProfileForm from "@/app/_components/ProfileForm"

const Page = () => {

    return (
        <div className="max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-accent-400 mb-2">Please find your profile details</h1>
                <span className="text-primary-400">You can edit the details if you like</span>
            </div>
            <div className="profile-form">
                <ProfileForm/>
            </div>
        </div>
    )
}

export default Page
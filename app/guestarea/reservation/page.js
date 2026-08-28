import DeleteButton from "@/app/_components/DeleteButton"
import EditButton from "@/app/_components/EditButton"
import { auth } from "@/app/_lib/auth"
import { getBookings } from "@/app/_lib/data-service"

const Reservation = async () => {

    const session = await auth()
    const allbookings = await getBookings(session?.user?.GuestEmail.id)

    return (
        <section>
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-accent-400">Below are all your reservations</h1>
            </div>
            <div className="flex flex-col gap-4">

                {allbookings?.length ? allbookings.map((booking) => (
                    <div key={booking.id} className="flex flex-wrap items-center gap-6 rounded-lg border border-primary-800 bg-primary-900 p-6">
                        <div className="flex flex-col">
                            <span className="text-xs uppercase tracking-wide text-primary-400">Price</span>
                            <span className="text-lg font-medium text-accent-400">${booking.CabinPrice}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs uppercase tracking-wide text-primary-400">Guests</span>
                            <span className="text-lg font-medium text-primary-100">{booking.NumGuest}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs uppercase tracking-wide text-primary-400">Status</span>
                            <span className="text-lg font-medium text-primary-100">{booking.Status}</span>
                        </div>
                        <div className="ml-auto">
                            <span className={`rounded-full px-3 py-1 text-sm font-medium ${booking.IsPaid ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"}`}>
                                {booking.IsPaid ? "Paid" : "Unpaid"}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <EditButton bookingId={booking.id} />
                            <DeleteButton bookingId={booking.id} />
                        </div>
                    </div>
                )) : <h3>You have no Reservation's Yet</h3>}
            </div>
        </section>
    )
}

export default Reservation
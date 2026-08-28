import { deleteReservation } from "@/app/actions/serveractions"

const DeleteButton = ({bookingId}) =>{

    const deleteBookingWithId = deleteReservation.bind(null, bookingId);

    return(
        <form action={deleteBookingWithId}>
            <button className="rounded-md border border-red-900 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-900 hover:text-red-100 transition-colors">Delete</button>
        </form>
    )
}

export default DeleteButton
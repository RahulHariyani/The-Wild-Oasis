"use server"

import { revalidatePath } from "next/cache";
import { auth } from "../_lib/auth"
import supabase from "../_lib/supabase";

const updateProfile = async (formData) =>{
    const session = await auth();

    const guestName = formData.get("guestName");   // read by input's name=
    const country   = formData.get("Country");
    const Nationality = formData.get("Nationality");   // read by input's name=
    const Email   = formData.get("Email");
    const Address   = formData.get("Address");

    const {data, error} = await supabase
    .from("Guest Details")
    .update({Name:guestName,Email:Email,Country:country,Address:Address,Nationality:Nationality })
    .eq("Email",session.user.email)

    revalidatePath("/guestarea/profile")

}

const deleteReservation = async (bookingId, formData) =>{

    const {error} = await supabase
    .from("Bookings")
    .delete()
    .eq("id", bookingId)

    if(error){
        throw new Error("Booking could not be deleted");
    }

    revalidatePath("/guestarea/reservation")
}

export {updateProfile, deleteReservation} 
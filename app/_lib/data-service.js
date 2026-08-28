import supabase from "@/app/_lib/supabase"
import {notFound} from "next/navigation";
import { unstable_cache, unstable_noStore } from "next/cache";

const getCabins = async () =>{

    unstable_noStore();
    const {data,error} = await supabase
    .from("Cabins")
    .select("*")

    return data;
}

const getCabinById = async (params) =>{

    const {data,error} = await supabase
    .from("Cabins")
    .select("*")
    .eq("id", params)
    .single();

    if(error){
        notFound();
    }
    

    return data;
}

const getGuest = async (params) =>{

    const {data, result} = await supabase
    .from("Guest Details")
    .select("*")
    .eq("Email",params)
    .single();

    return data
}

const insertGuest = async (params) =>{

    const {data, result} = await supabase
    .from("Guest Details")
    .insert({Name:params.name, Email: params.email})

    return data
}

const getBookings = async (param) =>{
    
    const {data,error} = await supabase
    .from("Bookings")
    .select("*")
    .eq("GuestID", param)

    return data;
}

export { getCabins, getCabinById, getGuest, insertGuest, getBookings };

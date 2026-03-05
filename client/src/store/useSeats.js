// import { create } from 'zustand';

export async function getSeats() {
    try {
        const res = await fetch("http://localhost:3000/get_seates")
        const allData = await res.json();
        console.log(allData);
        return allData
    } catch (error) {
        console.log("the problem is in get all data in the client: ", error);
    }
}
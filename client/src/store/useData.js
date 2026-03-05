import { create } from 'zustand';

export async function getMovies() {
    try {
        const res = await fetch("http://localhost:3000/get_data")
        const allData = await res.json();
        console.log(allData);
        return allData
    } catch (error) {
        console.log("the problem is in get all data in the client: ", error);
    }
}

export const useMovies = create((set) => ({
    getAllMovies: [],
    fetchMovies: () => set({
        getAllMovies: async () => {
            try {
                const res = await fetch("http://localhost:3000/get_data")
                const allData = await res.json();
                console.log(allData);
                return allData
            } catch (error) {
                console.log("the problem is in get all data in the client: ", error);
            }
        }
    }),
}))
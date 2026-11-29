import { getSong } from "../service/song.api"
import { useContext } from "react"
import { SongContext } from "../song.context"

export const useSong = () => {
    const context = useContext(SongContext);
    const { song, setSong, loading, setLoading } = context

    async function handleGetSong({ mood }) {
        setLoading(true)
        try {
            const data = await getSong({mood})
            if (!data.song) {
                throw new Error(`No songs are available for the ${mood} mood yet.`)
            }
            setSong(data.song)
            return data.song
        } finally {
            setLoading(false)
        }
    }

    return ({
        song,
        setSong,
        loading,
        handleGetSong
    })
}
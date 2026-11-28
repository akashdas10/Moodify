import { useState } from "react"
import { createContext } from "react"

export const SongContext = createContext()

export const SongContextProvider = ({ children }) => {

    const [song, setSong] = useState({
        "url": "https://ik.imagekit.io/akashdas10/moodify/songs/Pushpa_Pushpa__From__Pushpa_2_The_Rule____-_Hindi__DownloadMing.WS__EHx_WieCj.mp3",
        "posterUrl": "https://ik.imagekit.io/akashdas10/moodify/posters/Pushpa_Pushpa__From__Pushpa_2_The_Rule____-_Hindi__DownloadMing.WS__SJ4zXFTDI.jpeg",
        "title": "Pushpa Pushpa (From \"Pushpa 2 The Rule\")  - Hindi [DownloadMing.WS]",
        "mood": "happy",
    })

    const [loading, setLoading] = useState(false)

    return (
        <SongContext.Provider value={{ song, setSong, loading, setLoading }}>
            {children}
        </SongContext.Provider>
    )
}
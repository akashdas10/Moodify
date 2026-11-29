const songModel = require("../models/song.model")
const storageService = require("../services/storage.service")
const id3 = require("node-id3")

const validMoods = ["sad", "happy", "surprised"]

function createDefaultPoster(mood) {
    const color = mood === "happy" ? "#d2f477" : mood === "sad" ? "#8ab5e8" : "#c2a0ff"
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#292b22"/></linearGradient></defs><rect width="640" height="640" fill="url(#g)"/><circle cx="320" cy="320" r="155" fill="#171812" fill-opacity=".72"/><path d="M296 392V224l153-25v154" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="24"/><circle cx="265" cy="396" r="39" fill="${color}"/><circle cx="410" cy="369" r="39" fill="${color}"/><text x="320" y="540" fill="#fff" font-family="Arial,sans-serif" font-size="28" font-weight="700" text-anchor="middle">MOODIFY</text></svg>`
    return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function safeFileName(value) {
    return value.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 120)
}

async function uploadSong(req, res) {
    const songFile = req.files?.song?.[0]
    const posterFile = req.files?.poster?.[0]
    if (!songFile) {
        return res.status(400).json({ message: "Choose an MP3 file to upload." })
    }

    const mood = req.body.mood?.trim().toLowerCase()
    if (!validMoods.includes(mood)) {
        return res.status(400).json({ message: "Choose a valid mood: happy, sad, or surprised." })
    }

    const tags = id3.read(songFile.buffer) || {}
    const title = req.body.title?.trim() || tags.title?.trim() || songFile.originalname.replace(/\.mp3$/i, "").trim()
    const artist = req.body.artist?.trim() || tags.artist?.trim() || ""
    if (!title || title.length > 120) {
        return res.status(400).json({ message: "Song title is required and must be 120 characters or fewer." })
    }

    const fileName = `${safeFileName(title)}-${Date.now()}`
    const embeddedImage = tags.image?.imageBuffer
    const imageBuffer = posterFile?.buffer || embeddedImage
    const imageExtension = posterFile
        ? posterFile.originalname.split(".").pop().toLowerCase()
        : tags.image?.mime?.split("/").pop() || "jpeg"

    const [songAsset, posterAsset] = await Promise.all([
        storageService.uploadFile({
            buffer: songFile.buffer,
            filename: `${fileName}.mp3`,
            folder: "/moodify/songs"
        }),
        imageBuffer
            ? storageService.uploadFile({
                buffer: imageBuffer,
                filename: `${fileName}.${imageExtension}`,
                folder: "/moodify/posters"
            })
            : Promise.resolve({ url: createDefaultPoster(mood) })
    ])

    const song = await songModel.create({
        title,
        artist,
        url: songAsset.url,
        posterUrl: posterAsset.url,
        mood,
    })

    res.status(201).json({
        message: "song created successfully",
        song
    })

}

async function getSong(req, res) {

    const mood = req.query.mood?.trim().toLowerCase()
    if (!validMoods.includes(mood)) {
        return res.status(400).json({ message: "Choose a valid mood: happy, sad, or surprised." })
    }

    const song = await songModel.findOne({
        mood,
    })

    res.status(200).json({
        message: "song fetched successfully.",
        song,
    })

}


module.exports = { uploadSong, getSong }
const multer = require("multer")

const storage = multer.memoryStorage()

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 25,
        files: 2,
        fields: 4,
        fieldSize: 1024 * 120
    },
    fileFilter: (req, file, callback) => {
        const extension = file.originalname.toLowerCase().split(".").pop()
        const isSong = file.fieldname === "song"
            && extension === "mp3"
            && ["audio/mpeg", "audio/mp3"].includes(file.mimetype)
        const isPoster = file.fieldname === "poster"
            && ["png", "jpg", "jpeg", "webp"].includes(extension)
            && ["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)

        if (isSong || isPoster) {
            return callback(null, true)
        }

        return callback(new Error("Upload an MP3 song and optional PNG, JPG, or WebP cover art."))
    }
})

function uploadSongFiles(req, res, next) {
    upload.fields([
        { name: "song", maxCount: 1 },
        { name: "poster", maxCount: 1 }
    ])(req, res, (error) => {
        if (!error) return next()

        const message = error.code === "LIMIT_FILE_SIZE"
            ? "Each uploaded file must be 25 MB or smaller."
            : error.message

        return res.status(400).json({ message })
    })
}

module.exports = uploadSongFiles
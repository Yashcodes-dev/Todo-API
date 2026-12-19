import "dotenv/config"
import {app} from "./app.js"
import { ConnectDB } from "./db/index.js"

const PORT = process.env.PORT || 8000

ConnectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error)
    })
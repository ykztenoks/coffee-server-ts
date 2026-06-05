import express from "express"
import cors from "cors"
import morgan from "morgan"
import coffeeRouter from "./routes/coffee.routes.js"
import "dotenv/config"

const app = express()
app.use(cors())
app.use(morgan("dev"))
app.use(express.json())

app.use("/coffee", coffeeRouter)

app.listen(process.env.PORT, () => {
  console.clear()
  console.log("Server up and running!")
})

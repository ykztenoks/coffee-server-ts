import { Router } from "express"
import { prisma } from "../client/prisma.client.js"
const router = Router()

router.get("/", async (req, res) => {
  try {
    const coffees = await prisma.coffeeRecipe.findMany()

    console.log("coffees 💥", coffees)
    return res.status(200).json(coffees)
  } catch (error) {
    console.log(error)
  }
})

router.get("/:id", async (req, res) => {
  try {
    const coffee = await prisma.coffeeRecipe.findUnique({
      where: { id: req.params.id },
    })

    console.log("coffees 💥", coffee)
    return res.status(200).json(coffee)
  } catch (error) {
    console.log(error)
  }
})

router.post("/create", async (req, res) => {
  try {
    const { title, waterTempCelsius, beanOrigin, instructions, ingredients } =
      req.body

    const response = await prisma.coffeeRecipe.create({
      data: {
        title,
        waterTempCelsius,
        beanOrigin,
        instructions,
        ingredients,
      },
    })

    console.log(response)
    return res.status(201).json({ msg: "created" })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ msg: "error", error })
  }
})

router.delete("/delete", async (req, res) => {
  try {
    const deleted = await prisma.coffeeRecipe.delete({
      where: { id: req.body.id },
    })

    return res.status(200).json({ msg: "deleted succesfuly" })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ msg: "error", error })
  }
})

export default router

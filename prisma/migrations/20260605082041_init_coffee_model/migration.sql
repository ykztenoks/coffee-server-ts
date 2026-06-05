-- CreateTable
CREATE TABLE "CoffeeRecipe" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "beanOrigin" TEXT NOT NULL,
    "waterTempCelsius" INTEGER NOT NULL,
    "instructions" TEXT NOT NULL,
    "ingredients" TEXT[],

    CONSTRAINT "CoffeeRecipe_pkey" PRIMARY KEY ("id")
);

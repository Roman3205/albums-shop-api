-- CreateTable
CREATE TABLE "author" (
    "id" UUID NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "country" VARCHAR(30) NOT NULL,
    "description" VARCHAR(500),
    "photo" VARCHAR(500) NOT NULL,
    "date_of_birth" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "author_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "author_name_key" ON "author"("name");

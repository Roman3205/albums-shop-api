-- CreateTable
CREATE TABLE "album" (
    "id" UUID NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "description" VARCHAR(500),
    "cover" VARCHAR(500) NOT NULL,
    "date" TIMESTAMPTZ NOT NULL,
    "author_id" UUID NOT NULL,

    CONSTRAINT "album_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "album_title_key" ON "album"("title");

-- AddForeignKey
ALTER TABLE "album" ADD CONSTRAINT "album_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "author"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Events can now belong to several categories through an implicit
-- many-to-many join table. "A" is Category.id and "B" is Event.id.

-- CreateTable
CREATE TABLE "_CategoryToEvent" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CategoryToEvent_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CategoryToEvent_B_index" ON "_CategoryToEvent"("B");

-- AddForeignKey
ALTER TABLE "_CategoryToEvent" ADD CONSTRAINT "_CategoryToEvent_A_fkey" FOREIGN KEY ("A") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToEvent" ADD CONSTRAINT "_CategoryToEvent_B_fkey" FOREIGN KEY ("B") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Backfill: carry every event's existing single category into the join table.
INSERT INTO "_CategoryToEvent" ("A", "B")
SELECT "categoryId", "id" FROM "Event" WHERE "categoryId" IS NOT NULL
ON CONFLICT DO NOTHING;

-- The old column stays for one release so the deployment that is live while
-- this one builds keeps working. It is nullable and unconstrained from here
-- on, and a follow-up migration drops it.

-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_categoryId_fkey";

-- DropIndex
DROP INDEX "Event_categoryId_idx";

-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "categoryId" DROP NOT NULL;

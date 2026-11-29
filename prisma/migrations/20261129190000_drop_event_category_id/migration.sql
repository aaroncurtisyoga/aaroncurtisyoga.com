-- Events moved to the _CategoryToEvent join table in
-- 20261129170000_event_multiple_categories, which backfilled it from this
-- column. Nothing has read or written the column since.

-- AlterTable
ALTER TABLE "Event" DROP COLUMN "categoryId";

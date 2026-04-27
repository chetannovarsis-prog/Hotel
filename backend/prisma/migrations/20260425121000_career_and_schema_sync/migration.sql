-- Align DB schema with current Prisma schema

-- Create Career table used by /api/careers endpoints
CREATE TABLE "Career" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "message" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Career_pkey" PRIMARY KEY ("id")
);

-- Room.videos is required in Prisma schema
ALTER TABLE "Room"
ADD COLUMN "videos" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- GalleryItem.type is required in Prisma schema
ALTER TABLE "GalleryItem"
ADD COLUMN "type" TEXT NOT NULL DEFAULT 'image';

-- Event model now allows nullable description and includes optional capacity
ALTER TABLE "Event"
ALTER COLUMN "description" DROP NOT NULL,
ADD COLUMN "capacity" TEXT;

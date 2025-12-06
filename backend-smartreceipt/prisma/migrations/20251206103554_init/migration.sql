-- CreateTable
CREATE TABLE "Receipt" (
    "id" SERIAL NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "merchantName" TEXT,
    "receiptDate" TIMESTAMP(3),
    "totalAmount" DECIMAL(10,2),
    "items" JSONB,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Receipt_pkey" PRIMARY KEY ("id")
);

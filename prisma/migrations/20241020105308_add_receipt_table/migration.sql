-- CreateTable
CREATE TABLE "Bookingrq" (
    "firstname" CHAR,
    "id" SERIAL NOT NULL,
    "lastname" CHAR,
    "checkin" DATE,
    "checkout" DATE,
    "phonenumber" INTEGER,
    "amount" INTEGER,
    "location" CHAR,

    CONSTRAINT "Bookingrq_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Receipt" (
    "id" SERIAL NOT NULL,
    "bookingId" INTEGER NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Receipt_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Receipt" ADD CONSTRAINT "Receipt_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Bookingrq"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

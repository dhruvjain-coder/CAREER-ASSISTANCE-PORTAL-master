"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function updateUser(data) {

  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId
    }
  });

  if (!user) {
    throw new Error("User not found");
  }

  try {

    const result = await db.$transaction(async (tx) => {

      let industryInsight = await tx.industryInsight.findUnique({
        where: {
          industry: data.industry
        }
      });

      // अगर industry data नहीं है तो dummy data create होगा
      if (!industryInsight) {

        industryInsight = await tx.industryInsight.create({
          data: {
            industry: data.industry,
            salaryRange: "5-10 LPA",
            growthRate: "High",
            demandLevel: "High",
            topSkills: [
              "Problem Solving",
              "Communication",
              "Technical Knowledge"
            ],
            marketOutlook: "Growing",
            keyTrends: [
              "Artificial Intelligence",
              "Automation",
              "Cloud Computing"
            ],
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          }
        });

      }

      const updatedUser = await tx.user.update({
        where: {
          id: user.id
        },
        data: {
          industry: data.industry,
          experience: Number(data.experience),
          bio: data.bio,
          skills: data.skills
        }
      });

      return updatedUser;

    });

    revalidatePath("/dashboard");

    return result;

  } catch (error) {

    console.error("Error updating profile:", error);

    throw new Error("Failed to update profile");

  }

}

export async function getUserOnboardingStatus() {

  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId
    },
    select: {
      industry: true
    }
  });

  return {
    isOnboarded: !!user?.industry
  };

}
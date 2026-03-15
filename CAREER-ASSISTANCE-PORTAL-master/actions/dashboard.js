"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

// Dummy AI insights (No Gemini API)
export async function generateAIInsights(industry) {
  return {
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
    ]
  };
}

// Dashboard data
export async function getDashboardData() {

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

  const industryInsight = await db.industryInsight.findUnique({
    where: {
      industry: user.industry
    }
  });

  return {
    user,
    industryInsight
  };
}
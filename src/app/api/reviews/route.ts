import { NextResponse } from "next/server";

export const revalidate = 86400;

export async function GET() {
  // Temporarily disabled while Google Reviews propagate for new profiles.
  // Keeps the endpoint stable without generating console/network errors.
  return NextResponse.json(
    {
      placeName: null,
      rating: null,
      userRatingCount: null,
      reviews: [],
      disabled: true,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    }
  );
}


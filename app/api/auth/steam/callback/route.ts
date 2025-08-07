import { type NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    // Get the URL and query parameters
    const url = new URL(request.url);
    const params = Object.fromEntries(url.searchParams.entries());

    console.log("Received Steam callback with params:", params);

    // Check if this is a valid Steam OpenID response
    if (!params["openid.mode"] || params["openid.mode"] !== "id_res") {
      console.error("Invalid OpenID response mode:", params["openid.mode"]);
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Invalid authentication response`
      );
    }

    // Extract the Steam ID from the claimed_id
    // Format is typically: https://steamcommunity.com/openid/id/76561198XXXXXXXXX
    const claimedId = params["openid.claimed_id"];
    if (!claimedId) {
      console.error("No claimed_id in OpenID response");
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Missing identity information`
      );
    }

    const steamId = claimedId.split("/").pop();
    if (!steamId || !/^\d+$/.test(steamId)) {
      console.error("Invalid Steam ID format:", steamId);
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Invalid Steam ID format`
      );
    }

    console.log("Extracted Steam ID:", steamId);

    // Validate the OpenID response by sending a verification request to Steam
    // This step ensures the response is genuine
    const verifyParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      // Change mode to check_authentication for verification
      if (key === "openid.mode") {
        verifyParams.append(key, "check_authentication");
      } else {
        verifyParams.append(key, value);
      }
    }

    const verifyResponse = await fetch(
      "https://steamcommunity.com/openid/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: verifyParams.toString(),
      }
    );

    const verifyText = await verifyResponse.text();
    if (!verifyText.includes("is_valid:true")) {
      console.error("OpenID verification failed:", verifyText);
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Authentication verification failed`
      );
    }

    console.log("OpenID verification successful");

    // Fetch user data from Steam API
    const apiResponse = await fetch(
      `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${process.env.STEAM_API_KEY}&steamids=${steamId}`
    );

    if (!apiResponse.ok) {
      console.error(
        "Failed to fetch Steam user data:",
        await apiResponse.text()
      );
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Failed to fetch user data from Steam`
      );
    }

    const userData = await apiResponse.json();
    const playerData = userData.response.players[0];

    if (!playerData) {
      console.error("No player data returned from Steam API");
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/error?message=No player data found`
      );
    }

    // Create a user object with the data we need
    const userObject = {
      id: steamId,
      steamId: steamId,
      displayName: playerData.personaname,
      photos: [{ value: playerData.avatarfull }],
      profileUrl: playerData.profileurl,
      // Add any other fields you want to store
    };

    console.log("Created user object:", userObject);

    // Create a session for the authenticated user
    await createSession(userObject);

    // Redirect to the dashboard
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`
    );
  } catch (error) {
    console.error("Steam callback error:", error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/error?message=${encodeURIComponent(
        `Authentication failed - ${error.message}`
      )}`
    );
  }
}


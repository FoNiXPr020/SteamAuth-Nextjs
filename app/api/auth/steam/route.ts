import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/steam/callback`;
    const realm = process.env.NEXT_PUBLIC_APP_URL;

    // Construct the Steam OpenID URL manually
    const steamOpenIdUrl = new URL("https://steamcommunity.com/openid/login");

    // Add required OpenID parameters
    steamOpenIdUrl.searchParams.append(
      "openid.ns",
      "http://specs.openid.net/auth/2.0"
    );
    steamOpenIdUrl.searchParams.append("openid.mode", "checkid_setup");
    steamOpenIdUrl.searchParams.append("openid.return_to", returnUrl);
    steamOpenIdUrl.searchParams.append("openid.realm", realm);
    steamOpenIdUrl.searchParams.append(
      "openid.identity",
      "http://specs.openid.net/auth/2.0/identifier_select"
    );
    steamOpenIdUrl.searchParams.append(
      "openid.claimed_id",
      "http://specs.openid.net/auth/2.0/identifier_select"
    );

    // Redirect to Steam for authentication
    return NextResponse.redirect(steamOpenIdUrl.toString());
  } catch (error) {
    console.error("Steam auth error:", error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/error?message=Authentication failed - ${error.message}`
    );
  }
}

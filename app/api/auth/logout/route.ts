import { type NextRequest, NextResponse } from "next/server"
import { logout } from "@/lib/auth"

export async function GET(request: NextRequest) {
  await logout()
  return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/`)
}


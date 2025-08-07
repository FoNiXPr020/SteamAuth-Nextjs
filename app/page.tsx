import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SteamIcon } from "@/components/steam-icon"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 p-4 text-white">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-slate-800 p-8 shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome</h1>
          <p className="mt-2 text-slate-300">Sign in or register with your Steam account</p>
        </div>

        <div className="flex flex-col space-y-4">
          <Link href="/api/auth/steam" className="w-full">
            <Button className="w-full bg-[#171a21] hover:bg-[#2a475e]">
              <SteamIcon className="mr-2 h-5 w-5" />
              Continue with Steam
            </Button>
          </Link>

          <div className="text-center text-sm text-slate-400">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </div>
        </div>
      </div>
    </div>
  )
}


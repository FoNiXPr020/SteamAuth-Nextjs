import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export default async function Dashboard() {
  const user = await getSession()

  if (!user) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-4 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between rounded-lg bg-slate-800 p-4 shadow-lg">
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src={user.photos?.[0]?.value} alt={user.displayName} />
              <AvatarFallback>{user.displayName?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{user.displayName || "Steam User"}</h2>
              <p className="text-sm text-slate-400">Steam ID: {user.steamId}</p>
              {user.profileUrl && (
                <Link
                  href={user.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:underline"
                >
                  View Steam Profile
                </Link>
              )}
            </div>
          </div>
          <form action="/api/auth/logout">
            <Button variant="destructive">Logout</Button>
          </form>
        </div>

        <div className="rounded-lg bg-slate-800 p-6 shadow-lg">
          <h1 className="mb-4 text-2xl font-bold">Welcome to your Dashboard</h1>
          <p className="text-slate-300">
            You have successfully authenticated with Steam. This is your private dashboard.
          </p>
          <pre className="mt-4 max-h-60 overflow-auto rounded bg-slate-900 p-4 text-xs">
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}


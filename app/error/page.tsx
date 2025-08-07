import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ErrorPage({
  searchParams,
}: {
  searchParams: { message?: string }
}) {
  const errorMessage = searchParams.message || "An error occurred"

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 p-4 text-white">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-slate-800 p-8 shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-500">Error</h1>
          <p className="mt-2 text-slate-300">{errorMessage}</p>
        </div>

        <div className="flex justify-center">
          <Link href="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}


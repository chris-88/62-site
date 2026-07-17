import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import { useAuth } from '@/features/auth/AuthContext'

// Public, ungated. Deliberately spare: it leaks nothing about the family or the
// assets. Name, motto, one restrained line, and a way in.
export default function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-3xl">
        <p className="text-brand text-xs font-medium tracking-[0.3em] uppercase sm:text-sm sm:tracking-[0.35em]">
          Ubi disciplina, ibi libertas
        </p>

        <div className="border-foreground/70 mt-6 border-y py-7 sm:mt-8 sm:py-10">
          <h1 className="text-foreground text-5xl leading-[0.92] font-bold tracking-tight uppercase sm:text-7xl md:text-8xl">
            <span className="block">62 Lower</span>
            <span className="block font-light">Holdings</span>
          </h1>
        </div>

        <p className="text-muted-foreground mx-auto mt-6 max-w-xl text-base sm:mt-8 sm:text-lg">
          We are a privately held entity with long-term strategic interests.
        </p>

        <div className="mt-10">
          {user ? (
            <Link to="/wiki" className={buttonVariants({ variant: 'default', size: 'lg' })}>
              Enter
            </Link>
          ) : (
            <Link to="/sign-in" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Sign in
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

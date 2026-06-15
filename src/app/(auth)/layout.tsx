import { AppLogo } from "@/components/layout/app-logo";
import { APP_TAGLINE } from "@/lib/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — brand (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-plum flex-col justify-between p-12">
        <AppLogo size="lg" href="/" />
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            The Professional Network<br />for Doctors
          </h2>
          <p className="text-brand-violet/80 text-lg">{APP_TAGLINE}</p>
        </div>
        <p className="text-brand-violet/50 text-sm">© {new Date().getFullYear()} OnRounds. All rights reserved.</p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-16">
        <div className="lg:hidden mb-8">
          <AppLogo size="md" href="/" />
        </div>
        <div className="w-full max-w-md mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

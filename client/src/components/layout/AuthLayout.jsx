
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* Form Section */}
      <main className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>

      {/* Branding Section */}
      <aside className="relative hidden overflow-hidden bg-portlify-cyan lg:flex lg:items-center lg:justify-center">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-portlify-blue/70 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-portlify-aqua/30 blur-3xl" />

        <div className="relative z-10 max-w-lg px-12 text-center">
          <div className="mb-8 inline-flex rounded-2xl bg-white px-6 py-3 shadow-sm">
            <span className="text-2xl font-bold tracking-tight text-portlify-text">
              Port<span className="text-portlify-aqua">lify</span>
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight text-portlify-text">
            Your experience.
            <br />
            Your story.
            <br />
            Your portfolio.
          </h2>

          <p className="mt-5 text-base leading-7 text-portlify-muted">
            Turn your resume into a professional portfolio that
            represents your skills, experience and achievements.
          </p>
        </div>
      </aside>

    </div>
  );
}

export default AuthLayout;

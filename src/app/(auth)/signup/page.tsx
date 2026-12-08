
'use client'


import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { toast } from "@/components/ui/toast";


function Crown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.9 3.1a1 1 0 0 1 1.7-.2l3.7 4.4L12 .9l4.7 6.4 3.7-4.4a1 1 0 0 1 1.7.2l-2.2 9.4H4.1L1.9 3.1Z" />
      <rect x="3.9" y="13.5" width="16.2" height="1.7" rx="0.85" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.86c2.26-2.09 3.56-5.17 3.56-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

export default function LoginPage() {

      const handleEmailSignUp =async(e:React.SubmitEvent<HTMLElement>)=>{
    e.preventDefault();
    const formData= new FormData(e.target);
    const user= Object.fromEntries(formData.entries()) as {name:string, image?:string, email:string, password:string};
     
    const {data, error}= await authClient.signUp.email({
        ...user,
    });
    if (data) {
      toast.add({
    title: "Account Created Successfully!",
    description:
      "Welcome to BookNook! Your account has been created successfully.",
  });

  redirect("/");
}
    if(error){
      toast.add
      ({
    title: "Something is wrong! Please try again later.",
    description:
      "Registation Faild",
    });
    }
  }
   
  const handleGoogleSignIn= async() =>{
      const resData = await authClient.signIn.social({
    provider: "google",
    });
     if(resData){
      toast.add
      ({
    title: "Login successfully!",
    description:
      "Your has been login with google successfully.",
    });
    }
  }

      const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#f2d9da] px-3 py-6 sm:px-6 sm:py-10 dark:bg-[#1a1114]">

      <div className="relative z-10 w-full max-w-7xl overflow-hidden rounded-sm bg-[#fffdfb] shadow-[0_24px_70px_-45px_rgba(107,45,60,0.45)] lg:grid-cols-[1.02fr_1fr] dark:bg-[#181113] dark:shadow-black/40">
        {/* Photo panel */}
        

        {/* Form panel */}
        <section className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-blush-strong dark:hover:text-blush"
            >
              <ArrowLeft size={14} strokeWidth={1.6} />
              Back to home
            </Link>

            <span className="font-serif text-[0.65rem] tracking-[0.28em] text-faint lg:hidden">
              WEDPLAN
            </span>
          </div>

          <div className="mx-auto mt-8 flex max-w-sm flex-col items-center text-center sm:mt-10">
            <Crown className="h-4 w-6 text-blush" />
             <header className="mx-auto max-w-xl text-center">
            <h1 className="mt-4 font-serif text-7xl leading-tight tracking-tight text-blush-strong sm:text-3xl md:text-4xl">
              Start Your Wedding Journey
            </h1>

            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-subtle sm:text-sm">
              Create your free account and access all planning tools.
            </p>
          </header>
          </div>

          <form
            onSubmit={handleEmailSignUp}
            method="post"
            className="mx-auto mt-8 max-w-sm space-y-6 sm:mt-9"
          >
            <div>
              <label
                htmlFor="text"
                className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase"
              >
                Full Name
              </label>
              <div className="relative mt-2">
                <Mail
                  size={16}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-blush-strong"
                  aria-hidden="true"
                />
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter your name"
                  className="h-11 w-full border-b border-line bg-transparent pl-7 text-sm text-ink transition-colors outline-none placeholder:text-placeholder focus:border-blush"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="Image"
                className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase"
              >
                Profile Image URL
              </label>
              <div className="relative mt-2">
                <Mail
                  size={16}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-blush-strong"
                  aria-hidden="true"
                />
                <input
                  id="Image"
                  name="image"
                  type="url"
                  autoComplete="url"
                  required
                  placeholder="Enter your image url"
                  className="h-11 w-full border-b border-line bg-transparent pl-7 text-sm text-ink transition-colors outline-none placeholder:text-placeholder focus:border-blush"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase"
              >
                Email address
              </label>
              <div className="relative mt-2">
                <Mail
                  size={16}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-blush-strong"
                  aria-hidden="true"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-11 w-full border-b border-line bg-transparent pl-7 text-sm text-ink transition-colors outline-none placeholder:text-placeholder focus:border-blush"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-[0.68rem] font-medium tracking-[0.2em] text-faint uppercase"
              >
                Password
              </label>
              <div className="relative mt-2">
                <Lock
                  size={16}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-blush-strong"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className="h-11 w-full border-b border-line bg-transparent pl-7 text-sm text-ink transition-colors outline-none placeholder:text-placeholder focus:border-blush"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>

              </div>
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-blush px-6 text-sm font-medium tracking-wide text-on-blush transition-colors duration-300 hover:bg-blush-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush"
            >
              Sign up
              <ArrowRight size={16} strokeWidth={1.7} />
            </button>

            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[0.65rem] tracking-[0.25em] text-faint uppercase">
                or
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <button
              type="button"
              onSubmit={handleGoogleSignIn}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 border border-line-strong bg-transparent text-sm text-ink transition-colors duration-300 hover:border-blush hover:bg-blush-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </form>

          <p className="mx-auto mt-8 max-w-sm text-center text-sm text-subtle">
            have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-blush-strong transition-colors hover:text-plum"
            >
              Login
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

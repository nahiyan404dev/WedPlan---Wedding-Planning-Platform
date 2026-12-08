
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X, UserRound, LogOut, Settings } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { authClient } from "@/lib/auth-client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Add-Browse", href: "/add-browse" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const {data:session} = authClient.useSession();
  const user =session?.user;
  
   const handleLogOut= ()=>{
      authClient.signOut();
   }



  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (search.trim()) {
      window.location.href = `/services?search=${encodeURIComponent(
        search.trim()
      )}`;
    }
  };



  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#f1e7e5] bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-[#30283b] dark:bg-[#161010]">

      <nav className="container mx-auto flex h-16 items-center justify-between gap-2 px-3 sm:px-5 md:px-8">

        {/* Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex shrink-0 items-center gap-3 text-[#b98787] transition-all duration-300 hover:text-[#986767] dark:text-[#e6b8b8] dark:hover:text-[#f5d5d5]"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span className="transition-transform duration-300 hover:scale-110">
            {isOpen ? (
              <X size={23} strokeWidth={1.5} />
            ) : (
              <Menu size={25} strokeWidth={1.5} />
            )}
          </span>

          <span className="hidden font-serif text-xs tracking-[0.2em] md:inline">
            INFO
          </span>
        </button>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex min-w-0 max-w-[140px] flex-1 items-center gap-1.5 border-b border-[#e8dedd] py-2 transition-colors duration-300 sm:mx-4 sm:max-w-[220px] md:max-w-xs dark:border-[#514257]"
        >
          <Search
            size={17}
            strokeWidth={1.5}
            className="shrink-0 text-[#bd9292] dark:text-[#d9aaaa]"
          />

          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full min-w-0 bg-transparent font-serif text-xs text-[#443737] outline-none placeholder:text-[#b9aaaa] sm:text-sm dark:text-[#f5eeee] dark:placeholder:text-[#a99aaa]"
          />
        </form>

        {/* Authentication */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

          <ThemeToggle />
            {
          user? <DropdownMenu>
      <DropdownMenuTrigger render={ 
        <Avatar>
              <AvatarImage
              referrerPolicy="no-referrer"
                src={user?.image as string}
                alt="user image"
                className="grayscale p-4 "
              />
              <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
        </Avatar>
      }/>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>
             <h1 className="flex mt-3 font-bold">My Account</h1>
              <p className="flex">{user?.email}</p> 
            </DropdownMenuLabel>
          <DropdownMenuItem>
            <Link href="/profile">
            <UserRound size={16} className=" mr-1 inline"/>  Profile
             </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings size={18} className=" mr-1 inline"/>Settings
             
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogOut}>
          <LogOut size={18} className=" mr-1 inline"/> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu> : <>
        <Link
            href="/login"
            className="group inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-xs font-medium text-[#b98787] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f8eeee] hover:text-[#986767] sm:gap-2 sm:px-4 sm:text-sm dark:text-[#e6b8b8] dark:hover:bg-[#30243c] dark:hover:text-[#f5d5d5]"
          >
            <UserRound
              size={16}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            Login
          </Link>

          {/* Sign Up */}
          <Link
            href="/signup"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#b98787] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#986767] hover:shadow-md active:scale-95 sm:px-5 sm:text-sm dark:bg-[#986767] dark:hover:bg-[#b98787]"
          >
            Sign up
          </Link>
        </>

      } 
        </div>
      </nav>

      {/* Navigation Dropdown */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden shadow-lg border-b border-white bg-[#180c0c] transition-all duration-500 ease-in-out dark:border-[#180c0c] dark:bg-[#1a1212] dark:shadow-black/30 ${
          isOpen
            ? "max-h-96 translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">

          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{
                transitionDelay: isOpen ? `${index * 60}ms` : "0ms",
              }}
              className={`border-b border-[#f5eded] py-4 font-serif text-base text-[#986767] transition-all duration-300 hover:translate-x-2 hover:pl-2 hover:text-[#bd8c8c] sm:text-lg dark:border-[#30283b] dark:text-[#986767] dark:hover:text-[#e6b8b8] ${
               
                isOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-3 opacity-0"
              }`}
            >
              {link.name}
            </Link>
          ))}

        </div>
      </div>
    </header>
  );
}

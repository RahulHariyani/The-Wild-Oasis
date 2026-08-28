import Link from "next/link";
import Image from "next/image";
import {auth} from "@/app/_lib/auth"

const Navigation = async () => {

  const session = await auth();

  return (
    <header className="border-b border-primary-800 bg-primary-950/60 backdrop-blur sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 text-primary-100 hover:text-accent-400 transition-colors"
        >
          <Image
            src="/images/logo.png"
            alt="The Wild Oasis logo"
            width={48}
            height={48}
            className="rounded-full"
          />
          <span className="text-xl font-semibold tracking-wide">
            The Wild Oasis
          </span>
        </Link>

        <nav>
          <ul className="flex items-center gap-8 text-lg">
            <li>
              <Link
                href="/about"
                className="text-primary-200 hover:text-accent-400 transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/cabins"
                className="text-primary-200 hover:text-accent-400 transition-colors"
              >
                Cabins
              </Link>
            </li>
            <li>
              {session?.user?.image ? (
                <Link
                  href="/guestarea"
                  className="flex items-center gap-3 text-primary-200 hover:text-accent-400 transition-colors"
                >
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "Guest"}
                    width={40}
                    height={40}
                    className="rounded-full"
                    referrerPolicy="no-referrer"
                  />
                  <span>Guest Area</span>
                </Link>
              ) : (<Link
                href="/guestarea"
                className="text-primary-200 hover:text-accent-400 transition-colors"
              >
                Guest Area
              </Link>)}
              
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
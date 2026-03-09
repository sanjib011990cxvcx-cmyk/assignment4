import Link from "next/link";
import { useUser } from "../context/UserContext";

export default function Header() {

  const { user } = useUser();

  return (
    <header className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">

      <h2 className="text-xl font-bold">Next.js App</h2>

      <nav className="flex gap-6">

        <Link href="/" prefetch={true}>
          Home
        </Link>

        <Link href="/news" prefetch={true}>
          News
        </Link>

        <Link href="/dashboard" prefetch={true}>
          Dashboard
        </Link>

      </nav>

      <div>
        {user?.name && (
          <span className="text-sm">
            Welcome, {user.name}
          </span>
        )}
      </div>

    </header>
  );
}
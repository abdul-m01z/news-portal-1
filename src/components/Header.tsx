import Link from "next/link";
import Container from "@/components/Container";
import { auth } from "@/auth";
import { logoutAction } from "@/app/actions/auth";

export default async function Header() {
  const session = await auth();
  const user = session?.user;
  const links = [
    { href: "/", label: "Home" },
    { href: "/articles", label: "Articles" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
  ];
  if (user) links.push({ href: "/dashboard", label: "Bookmarks" });
  if (user?.role === "ADMIN") links.push({ href: "/admin", label: "Admin" });
  if (!user) links.push({ href: "/login", label: "Login" }, { href: "/register", label: "Register" });

  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-slate-950">
          The Daily <span className="text-amber-700">Chronicle.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-amber-700">
              {link.label}
            </Link>
          ))}
          {user && (
            <form action={logoutAction}>
              <button type="submit" className="transition hover:text-amber-700">Logout ({user.name})</button>
            </form>
          )}
        </nav>
      </Container>
    </header>
  );
}

import { Button } from "@/components/ui/button";
import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
//   Bell,
  CircleUser,
  Home,
  Menu,
  Package,
  Package2,
  Search,
} from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="grid h-screen w-full md:grid-cols-[240px_1fr] overflow-hidden">
      {/* ================= Sidebar ================= */}
      <aside className="hidden md:flex flex-col border-r bg-muted/40">
        {/* Logo */}
        <div className="flex h-14 items-center border-b px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <Package2 className="h-6 w-6" />
            <span>Sujoy&apos;s Book</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 px-4 py-4 text-sm font-medium">
          <NavLink
            to="/dashboard/home"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                isActive
                  ? "bg-muted text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`
            }
          >
            <Home className="h-4 w-4" />
            Home
          </NavLink>

          <NavLink
            to="/dashboard/books"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                isActive
                  ? "bg-muted text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`
            }
          >
            <Package className="h-4 w-4" />
            Books
          </NavLink>
        </nav>

        {/* Bottom Card */}
        {/* <div className="mt-auto p-4">
          <Card>
            <CardHeader className="p-4">
              <CardTitle>Upgrade to Pro</CardTitle>
              <CardDescription>
                Unlock all features and priority support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="sm" className="w-full">
                Upgrade
              </Button>
            </CardContent>
          </Card>
        </div> */}
      </aside>

      {/* ================= Main ================= */}
      <div className="flex flex-col">
        {/* Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-60">
              <nav className="flex flex-col gap-2 mt-4">
                <Link
                  to="/dashboard/home"
                  className="flex items-center gap-2 font-semibold"
                >
                  <Package2 className="h-6 w-6" />
                  Coder&apos;s Book
                </Link>
                <Link to="/dashboard/home">Home</Link>
                <Link to="/dashboard/books">Books</Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-8 md:w-2/3 lg:w-1/3"
              />
            </div>
          </div>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

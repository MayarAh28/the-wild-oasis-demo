import { auth } from "../_lib/auth";
import Navigation from "./Navigation";
import Logo from "./Logo";

async function Header() {
  const session = await auth();

  return (
    <header className="border-b border-primary-900 px-4 sm:px-8 py-5">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Logo />
        <Navigation session={session} />
      </div>
    </header>
  );
}

export default Header;

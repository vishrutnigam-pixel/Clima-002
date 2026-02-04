import { Link } from 'react-router-dom';
import { useTheme } from './context/theam-provider';
import { CitySearch } from "./city-search";
import DarkModeButton from './ui/darkmode_button';
export function Header() {
  const { theme,setTheme } = useTheme();

  return (
    <div className='flex justify-center'>
      <header className="sticky top-2 z-60 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4.5">
      <div className="container mx-auto flex h-10 items-center justify-between px-4">
        <Link to={"/"}>
          <img
            src={theme === "dark" ? "/Clima-logo.png" : "/Clima-logo.png"}
            alt="Clima"
            className="h-40"
          />
        </Link>

        <div className="flex gap-4">
          <CitySearch />
         <DarkModeButton/>

        </div>
      </div>
    </header>
    </div>
  );
}


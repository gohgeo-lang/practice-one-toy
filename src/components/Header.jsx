import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex w-full py-2 px-6 m-0 items-center bg-stone-200/80 backdrop-blur-sm justify-between">
      <div>
        <p className="font-bold text-2xl text-white cursor-pointer hover:text-orange-400 active:scale-[1.03]">
          <Link to="/">MIN</Link>
        </p>
      </div>
      <ul className="gap-5 text-white hidden md:flex">
        <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
          <Link to="/about"> About</Link>
        </li>
        <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
          <Link to="/service">Service</Link>
        </li>
        <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      <button
        className="flex flex-col cursor-pointer font-base text-2xl text-white md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        ≡
      </button>
      <div
        className={`absolute top-full w-screen left-0 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-40" : "max-h-0"
        }`}
      >
        <ul className="flex justify-around text-white w-[100%] bg-stone-300 p-3 md:hidden">
          <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
            <Link to="/about"> About</Link>
          </li>
          <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
            <Link to="/service">Service</Link>
          </li>
          <li className="cursor-pointer hover:text-stone-500 active:scale-[0.96]">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

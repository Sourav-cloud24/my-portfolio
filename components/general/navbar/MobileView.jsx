import Link from "next/link";
import { RxCross2 } from "react-icons/rx";

const MobileView = ({ isOpen, onClose, navLink }) => {
  return (
    <div
      className={`
        fixed top-0 right-0 bottom-0 w-72 bg-yellow-300 z-50 md:hidden
        transform transition-transform duration-500 ease-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        flex items-center justify-center
      `}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-2xl text-black"
      >
        <RxCross2 />
      </button>

      {/* Centered Menu */}
      <ul className="flex flex-col items-center gap-6 text-lg">
        {navLink.map((nav) => (
          <li key={nav.url}>
            <Link
              href={nav.url}
              onClick={onClose}
              className="hover:text-gray-600 transition"
            >
              {nav.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MobileView;

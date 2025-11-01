import Link from "next/link";

export default function Header() {
  const linkStyling = "p-1 m-2 text-xl hover:underline";
  return (
    <header className="flex justify-between items-center h-20 bg-[#2C302E]">
      <nav className="p-2 m-2">
        <ul>
          <li>
            <Link href={`/`} className={linkStyling}>Home</Link>
          </li>
          <li>
            <Link href={`/artSearch`} className={linkStyling}>Artworks</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
import Link from "next/link";

export default function SideBar() {
  return (
    <nav className="mx-4 flex flex-col">

      <Link href={"/"}>Home</Link>
      <Link href={"../product"}>Prodct</Link>
      <Link href={"../about"}>About</Link>
    </nav>
  );
}
{/* <header>
  <h1 className="text-2xl text-pink-300">ABC company</h1>
</header>; */}

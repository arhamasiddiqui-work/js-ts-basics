import Link from "next/link";

export default function Page() {
  return (
    <div className="p-4 ">
      <p className="text-2xl">Arhama Portfolio</p>
      <p>Developer</p>

      <div className="p-2">
        <div>
          <Link href={"/"}>Home</Link>
        </div>
        <div>
          <Link href={"/saved"}>Saved</Link>
        </div>
        <div>
          <Link href={"/cards"}>Cards</Link>
        </div>
      </div>
    </div>
  );
}

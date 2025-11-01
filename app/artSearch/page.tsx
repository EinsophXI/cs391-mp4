"use client";
import Link from "next/link";
import { useState } from "react";

export default function ArtSearch() {
  const [art, setArt] = useState("");
  return (
    <main className="flex flex-col items-center justify-center p-4 pt-40">
      <div className="w-full max-w-md p-6 rounded-xl border-2 flex flex-col items-center text-center">

        <h2 className="text-3xl font-bold p-2">Search Artworks</h2>
        <div className="w-full">
          <input
            id="art"
            placeholder="e.g. Medieval Knights, Mona Lisa, etc."
            value={art}
            className="border-2 p-3 rounded-lg w-full"
            onChange={(e) => {
              setArt(e.target.value);
            }}
          />
        </div>
        <Link
          href={art ? `/${art}` : "#"}
          className="inline-block w-full text-[#2C302E] bg-[#91AEC1] hover:bg-[#cadfed] rounded-lg text-sm px-5 py-2.5 text-center my-2"
        >
          Find Artworks
        </Link>
      </div>
    </main>
  );
} 
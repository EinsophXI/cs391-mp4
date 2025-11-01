import getData from "@/lib/getData";
import { ArtTypes } from "@/types/ArtTypes";

export default async function Art({ params }: { params: Promise<{ art: string }> }) {
  const art = decodeURIComponent((await params).art);
  try {
    const data = await getData(art);
    if (data.artworks.length === 0) {
      return (
        <div className="text-center pt-40">
          <h1 className="text-2xl-[#EDEBA0] font-bold mb-2">No artworks found</h1>
          <p className="text-[#EDEBA0]">
            Could not find artworks for “{art}”. Try searching something else.
          </p>
        </div>
      );
    }
    const artworks = Array.isArray(data.artworks) ? data.artworks.flat() : [];
    return (
      <main className="flex flex-col items-center p-6 pt-10">
        {artworks.map((artwork: ArtTypes) =>
          <div key={artwork.id} className="flex flex-col my-4 text-center items-center">
            <h1 className="text-xl font-bold">{artwork.title}</h1>
            {artwork.image ? (
              <img src={artwork.image} alt={artwork.title} height={200} width={200}
              />) : (
              <p text-gray-500>Image not available</p>
            )}
          </div>
        )}
      </main>
    );
  } catch (error) {
    console.error("Error fetching data:", error);
  }
  return (
    <div className="text-center pt-40">
      <h1 className="text-2xl font-bold mb-2 text-[#91AEC1]">
        Unable to load artworks
      </h1>
    </div>
  );
} 
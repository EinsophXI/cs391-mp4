"use server"

const API_KEY = process.env.ART_API_KEY;

export default async function getData(query: string) {
  const result = await fetch(`https://api.artsearch.io/artworks?api-key=${API_KEY}&query=${query}&number=5`);
  const data = result.json();
  return data;
}
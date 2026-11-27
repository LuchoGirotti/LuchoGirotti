import { escucho } from "@/content";

// Consulta Last.fm del lado del servidor para no exponer la API key.
// Necesita la variable de entorno LASTFM_API_KEY (ver .env.example).
export const revalidate = 60;

type LastfmImage = { size: string; "#text": string };
type LastfmTrack = {
  name: string;
  url: string;
  artist: { "#text": string };
  image: LastfmImage[];
  "@attr"?: { nowplaying?: string };
};

export async function GET() {
  const key = process.env.LASTFM_API_KEY;
  if (!key) {
    // Sin key no es un error: la tarjeta muestra el link al perfil.
    return Response.json({ disponible: false });
  }

  const url = new URL("https://ws.audioscrobbler.com/2.0/");
  url.searchParams.set("method", "user.getrecenttracks");
  url.searchParams.set("user", escucho.lastfmUser);
  url.searchParams.set("api_key", key);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const track: LastfmTrack | undefined = data?.recenttracks?.track?.[0];
    if (!track) return Response.json({ error: "Sin datos" }, { status: 404 });

    const tapa = track.image?.find((i) => i.size === "extralarge")?.["#text"] || track.image?.at(-1)?.["#text"] || null;
    return Response.json({
      tema: track.name,
      artista: track.artist["#text"],
      tapa,
      ahora: track["@attr"]?.nowplaying === "true",
      url: track.url ?? null,
    });
  } catch {
    return Response.json({ error: "Last.fm no respondió" }, { status: 502 });
  }
}

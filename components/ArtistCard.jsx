export default function ArtistCard({ artist }) {
  return (
    <article className="artist-card">
      <img src={artist.img} alt={artist.name} />
      <h3>{artist.name}</h3>
      <p>{artist.style}</p>
    </article>
  );
}

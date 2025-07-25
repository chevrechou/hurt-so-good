import ArtistCard from '../../components/ArtistCard.jsx';

const artists = [
  {
    name: 'Alex “Shade” Rivera',
    style: 'Blackwork / Neo Traditional',
    img: 'https://placehold.co/400x400'
  },
  {
    name: 'Mia Flores',
    style: 'Fine Line / Minimal',
    img: 'https://placehold.co/400x400'
  },
  {
    name: 'Jun Park',
    style: 'Color Realism',
    img: 'https://placehold.co/400x400'
  },
];

export default function Artists() {
  return (
    <section>
      <h1>Artists</h1>
      <div className="artist-grid">
        {artists.map((a) => (
          <ArtistCard key={a.name} artist={a} />
        ))}
      </div>
    </section>
  );
}

'use client';
import ArtistCard from '../../components/ArtistCard';
import '../../styles/artistCard.css';

const artists = [
  // Owner
  {
    name: 'Sam “Inkmaster” Lee',
    role: 'Owner',
    style: 'Black & Grey Realism',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/saminx',
    carousel: [
      'https://placehold.co/400x400?text=Owner+1',
      'https://placehold.co/400x400?text=Owner+2',
      'https://placehold.co/400x400?text=Owner+3'
    ]
  },

  // Residents
  {
    name: 'Alex “Shade” Rivera',
    role: 'Resident Artist',
    style: 'Blackwork / Neo Traditional',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/shadetattoos',
    carousel: [
      'https://placehold.co/400x400?text=Tattoo+1',
      'https://placehold.co/400x400?text=Tattoo+2',
      'https://placehold.co/400x400?text=Tattoo+3'
    ]
  },
  {
    name: 'Mia Flores',
    role: 'Resident Artist',
    style: 'Fine Line / Minimal',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/miaflores_ink',
    carousel: [
      'https://placehold.co/400x400?text=Fine+1',
      'https://placehold.co/400x400?text=Fine+2',
      'https://placehold.co/400x400?text=Fine+3'
    ]
  },
  {
    name: 'Jun Park',
    role: 'Resident Artist',
    style: 'Color Realism',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/junparktattoos',
    carousel: [
      'https://placehold.co/400x400?text=Color+1',
      'https://placehold.co/400x400?text=Color+2',
      'https://placehold.co/400x400?text=Color+3'
    ]
  },
  {
    name: 'Nina Cruz',
    role: 'Resident Artist',
    style: 'Traditional / Illustrative',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/ninatatts',
    carousel: [
      'https://placehold.co/400x400?text=Nina+1',
      'https://placehold.co/400x400?text=Nina+2',
      'https://placehold.co/400x400?text=Nina+3'
    ]
  },

  // Apprentices
  {
    name: 'Leo Kim',
    role: 'Apprentice',
    style: 'Geometric / Dotwork',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/leokimink',
    carousel: [
      'https://placehold.co/400x400?text=Leo+1',
      'https://placehold.co/400x400?text=Leo+2',
      'https://placehold.co/400x400?text=Leo+3'
    ]
  },
  {
    name: 'Emily Tran',
    role: 'Apprentice',
    style: 'Floral / Linework',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/emilytattoos',
    carousel: [
      'https://placehold.co/400x400?text=Emily+1',
      'https://placehold.co/400x400?text=Emily+2',
      'https://placehold.co/400x400?text=Emily+3'
    ]
  },
  {
    name: 'Rico Velez',
    role: 'Apprentice',
    style: 'Script / Chicano',
    img: 'https://placehold.co/400x400',
    ig: 'https://instagram.com/ricotatts',
    carousel: [
      'https://placehold.co/400x400?text=Rico+1',
      'https://placehold.co/400x400?text=Rico+2',
      'https://placehold.co/400x400?text=Rico+3'
    ]
  }
];


export default function Artists() {
  return (
    <section className="artists-section">
      <h1 className="artists-title">Meet Our Artists</h1>
      <div className="artist-grid">
        {artists.map((a) => (
          <ArtistCard key={a.name} artist={a} />
        ))}
      </div>
    </section>
  );
}

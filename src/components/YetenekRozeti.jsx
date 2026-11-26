import './YetenekRozeti.css'

function YetenekRozeti({ ad, seviye, ikon }) {
  return (
    <div className={seviye >= 4 ? 'rozet rozet-ileri' : 'rozet'}>
      <p className="rozet-ad">
        {ikon} {ad} – {seviye}/5
      </p>
      <p className="rozet-hedef">
        {seviye === 5 ? 'Hedefe Ulaşıldı' : <>Hedefe {5 - seviye} seviye kaldı</>}
      </p>
    </div>
  )
}

export default YetenekRozeti

import { FiExternalLink } from 'react-icons/fi'
import './ProjeKarti.css'

function ProjeKarti({ baslik, aciklama, teknolojiler, link, yil }) {
  return (
    <div className="proje-karti">
      <h3>{baslik}</h3>
      <p>{aciklama}</p>
      <p>
        <strong>Teknolojiler:</strong> {teknolojiler}
      </p>
      <p>
        <strong>Yıl:</strong> {yil}
      </p>
      <a href={link} target="_blank">
        Projeyi incele <FiExternalLink size={16} color="#d97706" />
      </a>
    </div>
  )
}

export default ProjeKarti

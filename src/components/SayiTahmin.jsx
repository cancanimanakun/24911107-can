import { useState } from 'react'
import './SayiTahmin.css'

// Sayı Tahmin oyunu - İpucu türüm: Asansör (numaramın son hanesi 7, tek)
function SayiTahmin({ baslik, enBuyuk }) {
  const [tutulanSayi, setTutulanSayi] = useState(() => Math.floor(Math.random() * enBuyuk) + 1)
  const [tahmin, setTahmin] = useState('')
  const [mesaj, setMesaj] = useState('')
  const [deneme, setDeneme] = useState(0)
  const [altSinir, setAltSinir] = useState(1)
  const [ustSinir, setUstSinir] = useState(enBuyuk)
  const [bildi, setBildi] = useState(false)

  function tahminEt() {
    const sayi = Number(tahmin)

    // boş ya da aralık dışı ise uyarı ver, deneme sayılmasın
    if (tahmin === '' || sayi < 1 || sayi > enBuyuk) {
      setMesaj('Lütfen 1 ile ' + enBuyuk + ' arasında bir sayı gir!')
      return
    }

    const yeniDeneme = deneme + 1
    setDeneme(yeniDeneme)

    if (sayi === tutulanSayi) {
      setMesaj('Tebrikler, ' + yeniDeneme + ' denemede bildin! 🎉')
      setBildi(true)
    } else if (sayi < tutulanSayi) {
      setMesaj('Yukarı ⬆')
      if (sayi + 1 > altSinir) {
        setAltSinir(sayi + 1)
      }
    } else if (sayi > tutulanSayi) {
      setMesaj('Aşağı ⬇')
      if (sayi - 1 < ustSinir) {
        setUstSinir(sayi - 1)
      }
    }

    setTahmin('')
  }

  function yenidenBasla() {
    setTutulanSayi(Math.floor(Math.random() * enBuyuk) + 1)
    setTahmin('')
    setMesaj('')
    setDeneme(0)
    setAltSinir(1)
    setUstSinir(enBuyuk)
    setBildi(false)
  }

  return (
    <div className="oyun">
      <h3>{baslik}</h3>
      <p>1 ile {enBuyuk} arasında bir sayı tuttum. Bakalım bulabilecek misin?</p>

      <p className="oyun-durum">
        Aralık: <strong>{altSinir} – {ustSinir}</strong> | Deneme: <strong>{deneme}</strong>
      </p>

      <div className="oyun-giris">
        <input type="number" value={tahmin} onChange={(e) => setTahmin(e.target.value)} />
        <button className="buton" onClick={tahminEt} disabled={bildi}>
          Tahmin Et
        </button>
        <button className="buton buton-ikincil" onClick={yenidenBasla}>
          Yeniden Başla
        </button>
      </div>

      <p className="oyun-mesaj">{mesaj}</p>
    </div>
  )
}

export default SayiTahmin

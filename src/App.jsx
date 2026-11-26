import { useState } from 'react'
import { FaMoon, FaSun, FaReact, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaDatabase, FaGithub, FaRegSmile } from 'react-icons/fa'
import { MdEmail, MdSchool } from 'react-icons/md'
import { IoGameController } from 'react-icons/io5'
import YetenekRozeti from './components/YetenekRozeti.jsx'
import ProjeKarti from './components/ProjeKarti.jsx'
import SayiTahmin from './components/SayiTahmin.jsx'
import avatar from './assets/avatar.svg'
import './App.css'

const ad = 'Can Canımana'
const bolum = 'Bilgisayar Programcılığı (Uzaktan)'
const okul = 'Kapadokya Üniversitesi Meslek Yüksekokulu'
const tanitim =
  'Merhaba, ben Can. Kapadokya Üniversitesi Meslek Yüksekokulu Bilgisayar Programcılığı bölümünde okuyorum. Web geliştirmeye ilgi duyuyorum ve şu sıralar React ile kullanıcı dostu arayüzler geliştirmeyi öğreniyorum.'

function App() {
  const [tema, setTema] = useState('acik')
  const [sayi, setSayi] = useState(0)

  function temaDegistir() {
    if (tema === 'acik') {
      setTema('koyu')
    } else {
      setTema('acik')
    }
  }

  return (
    <div className={'sayfa ' + tema}>
      <header className="header">
        <h2 className="logo">{ad}</h2>
        <nav className="menu">
          <a href="#hakkimda">Hakkımda</a>
          <a href="#yeteneklerim">Yeteneklerim</a>
          <a href="#projelerim">Projelerim</a>
          <a href="#oyun">Oyun Köşesi</a>
          <a href="#iletisim">İletişim</a>
        </nav>
        <button className="tema-buton" onClick={temaDegistir}>
          {tema === 'acik' ? <FaMoon size={20} color="#0f766e" /> : <FaSun size={20} color="#fbbf24" />}
        </button>
      </header>

      <section id="hakkimda" className="bolum hakkimda">
        <img className="avatar" src={avatar} alt="Can Canımana avatarı" />
        <div className="hakkimda-metin">
          <h1>{ad}</h1>
          <p className="okul">
            <MdSchool size={22} color="#f59e0b" /> {bolum} – {okul}
          </p>
          <p>{tanitim}</p>
          <button className="buton" onClick={() => setSayi(sayi + 1)}>
            <FaRegSmile size={18} color="#ffffff" /> Merhaba de 👋
          </button>
          <p>
            Bu siteye {sayi} kişi merhaba dedi
            {sayi >= 10 && <span className="populer">Popüler profil ⭐</span>}
          </p>
        </div>
      </section>

      <section id="yeteneklerim" className="bolum">
        <h2>Yeteneklerim</h2>
        <div className="kartlar">
          <YetenekRozeti ad="HTML" seviye={4} ikon={<FaHtml5 size={24} color="#e34f26" />} />
          <YetenekRozeti ad="CSS" seviye={4} ikon={<FaCss3Alt size={24} color="#1572b6" />} />
          <YetenekRozeti ad="JavaScript" seviye={3} ikon={<FaJs size={24} color="#e8b80c" />} />
          <YetenekRozeti ad="React" seviye={3} ikon={<FaReact size={24} color="#38bdf8" />} />
          <YetenekRozeti ad="Git & GitHub" seviye={2} ikon={<FaGitAlt size={24} color="#f05032" />} />
          <YetenekRozeti ad="SQL" seviye={2} ikon={<FaDatabase size={24} color="#8b5cf6" />} />
        </div>
      </section>

      <section id="projelerim" className="bolum">
        <h2>Projelerim</h2>
        <div className="kartlar">
          <ProjeKarti
            baslik="Can Canımana Portfolyo"
            aciklama="React ve Vite ile yaptığım açık/koyu temalı kişisel portfolyo sitem."
            teknolojiler="React, CSS"
            link="https://github.com/cancanimanakun/24911107-can"
            yil={2026}
          />
          <ProjeKarti
            baslik="Sayı Tahmin Oyunu"
            aciklama="Yukarı / Aşağı ipuçlarıyla tutulan sayıyı bulmaya çalıştığın oyun."
            teknolojiler="React, useState"
            link="https://github.com/cancanimanakun/24911107-can"
            yil={2026}
          />
          <ProjeKarti
            baslik="React Ders Çalışmaları"
            aciklama="Derste bileşenler, props ve state konularında yaptığım çalışmalar."
            teknolojiler="React, JavaScript"
            link="https://github.com/cancanimanakun"
            yil={2026}
          />
        </div>
      </section>

      <section id="oyun" className="bolum">
        <h2>
          <IoGameController size={28} color="#f59e0b" /> Oyun Köşesi
        </h2>
        <SayiTahmin baslik="Aklımdan bir sayı tuttum!" enBuyuk={100} />
      </section>

      <section id="iletisim" className="bolum">
        <h2>İletişim</h2>
        <div className="iletisim">
          <a href="mailto:can.canimana@kun.edu.tr">
            <MdEmail size={26} color="#14b8a6" /> can.canimana@kun.edu.tr
          </a>
          <a href="https://github.com/cancanimanakun" target="_blank">
            <FaGithub size={26} color="#8b5cf6" /> github.com/cancanimanakun
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>
          © 2026 {ad} – {bolum}
        </p>
      </footer>
    </div>
  )
}

export default App

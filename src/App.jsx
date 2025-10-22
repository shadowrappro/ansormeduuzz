import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import logo from "./assets/logo.svg";
import doctor from "./assets/doctor.svg";
import hijoma from "./assets/hijoma.png";
import manual from "./assets/manual.png";
import tabiy from "./assets/tabiy.jpg";
import zuluk from "./assets/zuluk.jpg";





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className= 'header container'>
        <div className='logo'>
          <div>
            <img src={logo} alt="logo" />
          </div>
          <h2>AnsorMed</h2>
        </div>
        <div className='categoriya'>
          <a href="#">Xizmatlar</a>
          <a href="#">Dorilar</a>
          <a href="#">Asal</a>
          <a href="#">Kontaktlar</a>
          <a href="#">Blog</a>
        </div>
        <div className='header-btn'>
          <button>Qabulga yozilish</button>
        </div>
      </header>
      <main>
        <section className='section1'>
          <div className='sahifa1 container'>
            <div>
              <h1>Tabiiy davolash usullari yordamida kasalliklardan xalos bo’ling.</h1>
              <p>Hijoma, manual terapiya, zuluk va turli tabiiy <br />  giyohlar eng ko’p uchraydigan kasalliklarni <br /> yengishda yordam beradi. Sog’ligingizni o’z ishining <br /> professionallariga ishonib topshiring.</p>
              <div>
                <button>Qabulga yozilish</button>
              </div>
            </div>
            <div>
              <img src={doctor} alt="doctor" />
            </div>
          </div>
        </section>
        <section className='section2'>
          <h2 className='xizmatlar'>Xizmatlar</h2>
          <div className='hijoma-tabiy'>
            <div className='hijoma-div'>
              <div>
                <img src={hijoma} alt="hijoma" />
              </div>
              <div className='h3-p'>
                <h3 className='hijoma-h3'>Hijoma</h3>
                <p>Imom Termiziy Abdulloh ibn Abbos raziyallohu anhumodan rivoyat qilganhadisda rasululloh sallallohu alayhi va sallam dedilar: «Sizlar hijoma qiladigan  kunlaringizning eng yaxshisi 17, 19 va 21-kunlardir» bu kunlar hijrij-kamariy  hisobdagi oylar kunlaridir.</p>
              </div>
            </div>
            <div className='manual-div'>
              <div>
                <img src={manual} alt="manual" />
              </div>
              <div className='manual-h3-p'>
                <h3>Manual terapiya</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ac metus placerat, pellentesque enim ac, rhoncus lectus. Maecenas et posuere lorem. Fusce sed  massa sit amet elit viverra hendrerit.</p>
              </div>
            </div>
            <div className='zuluk-div'>
              <div>
                <img src={zuluk} alt="zuluk" />
              </div>
              <div className='zuluk-h3-p'>
                <h3>Zuluk bilan davolash</h3>
                <p>Girudoterapiya (lot. hirūdō — «zuluk» va qad. yun. θεραπεία — «davolash») — ma’lum kasalliklarni dorivor zuluklar (Hirudo medicinalis) yordamida davolash  usuli. Fizioterapevtik muolaja, muqobil tibbiyotga oid sanaladi. Bunday zuluklar  ushbu kichik sinf chuvchalchanglariga oid yagona tur hisoblanadi, qolganlari  shifobaxsh ta’sir ko’rsatmaydi.</p>
              </div>
            </div>
            <div className='tabiy-div'>
              <div>
                <img src={tabiy} alt="manual" />
              </div>
              <div className='tabiy-h3-p'>
                <h3>Tabiiy dori vositalari</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ac metus placerat, pellentesque enim ac, rhoncus lectus. Maecenas et posuere lorem. Fusce sed  massa sit amet elit viverra hendrerit.</p>
              </div>
            </div>
          </div>
          <div className='section2-btn'>
            <button>Qabulga yozilish</button>
          </div>
        </section>
        <section className='section3 '>
          <div className='qabul'>
            <h1>Qabulga ro’yxatdan o’ting</h1>
            <div className='btn'>
              <div>
                <button className='btn1'>Qo’ng’iroq qilish</button>
              </div>
              <div>
                <button className='btn2'>Telegramdan yozish</button>
              </div>
            </div>
          </div>

        </section>
        <footer className='footer'>
          <div className='footer-div container'>
            <div className='logo'>
              <div>
                <img src={logo} alt="logo" />
              </div>
              <h2>AnsorMed</h2>
            </div>
            <div className='footer-categoriya'>
              <a href="#">Xizmatlar</a>
              <a href="#">Dorilar</a>
              <a href="#">Asal</a>
              <a href="#">Kontaktlar</a>
              <a href="#">Blog</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App

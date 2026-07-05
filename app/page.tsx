import React from 'react'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased font-sans relative overflow-x-hidden">
      
      {/* 
        VAN SEO ANAHTAR KELİMELERİ (Görünmez Arama Etiketleri)
      */}
      <span className="hidden opacity-0 pointer-events-none select-none">
        Van koltuk yıkama, Van halı yıkama, ipek koltuk yıkama van, van en iyi koltuk yıkama, 
        ipekyolu koltuk yıkama, edremit koltuk yıkama, tuşba koltuk yıkama, van koltuk yıkama fiyatları, 
        van koltuk yıkama firmaları, van yerinde koltuk temizleme, ipekkoltukyikama.com
      </span>

      {/* SAYFA İÇİ AKIŞKAN GEÇİŞ (SMOOTH SCROLL) VE GİRİŞ ANİMASYONLARI */}
      <style 
      
      dangerouslySetInnerHTML={{__html: `
        html {
          scroll-behavior: smooth;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-350 { animation-delay: 350ms; }
      `}} />

      {/* 1. ÜST BİLGİ ŞERİDİ (TOPBAR) */}
      <div className="w-full bg-[#071126] text-xs text-slate-300 py-2.5 px-4 shadow-sm border-b border-amber-500/20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="font-medium">📍 Van İçi Ücretsiz Servis: İpekyolu, Edremit, Tuşba</span>
            <span className="hidden md:inline text-amber-500">|</span>
            <span className="hidden md:inline">⏱️ Hızlı Teslimat & Yerinde Derinlemesine Temizlik</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="tel:+905300799622" className="hover:text-amber-500 font-bold text-white transition">0530 079 96 22</a>
          </div>
        </div>
      </div>

      {/* 2. PREMIUM MİNİMALİST MENÜ (SOLDAN SAĞA GOLD ÇİZGİ EFEKTLİ) */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Logo Bölümü */}
          <a href="https://ipekkoltukyikama.com" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-full bg-[#071126] flex items-center justify-center border-2 border-amber-500 p-1 shadow-md group-hover:scale-105 transition duration-300">
              <span className="text-amber-500 font-black text-sm tracking-tighter">İPEK</span>
            </div>
            <div>
              <span className="font-black text-lg tracking-wider text-[#071126] block leading-none">İPEK VAN</span>
              <span className="text-[10px] text-amber-600 tracking-widest font-bold uppercase">Halı & Koltuk Yıkama</span>
            </div>
          </a>

          {/* Menü Linkleri - Soldan Sağa Çizgi Animasyonu Eklendi */}
          <div className="hidden md:flex space-x-8 font-semibold">
            {[
              { label: 'Hizmetlerimiz', href: '#hizmetler' },
              { label: 'Nasıl Yıkıyoruz?', href: '#nasil-yikiyoruz' },
              { label: 'Leke Rehberi', href: '#leke-rehberi' },
              { label: 'İletişim', href: '#iletisim' },
            ].map((link, idx) => (
              <a 
                key={idx} 
                href={link.href} 
                className="relative py-2 text-slate-600 hover:text-[#071126] transition-colors duration-300 group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* Randevu Butonu */}
          <div>
            <a 
              href="https://wa.me/905300799622"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-amber-500 hover:bg-amber-600 text-[#071126] font-black px-5 py-2.5 rounded-xl text-sm transition-all duration-300 shadow-md shadow-amber-500/10 hover:shadow-lg inline-block transform hover:scale-105"
            >
              <span>Randevu Oluştur</span>
            </a>
          </div>
        </div>
      </nav>

      {/* 3. ARKA PLAN VİDEOLU BEYAZ HERO ALANI */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center px-4 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 w-full h-full z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-15 scale-105">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-house-cleaning-service-with-vacuum-cleaner-41655-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center mt-6 opacity-0 animate-fade-in-up">
          <span className="bg-[#071126]/5 border border-[#071126]/10 text-[#071126] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 inline-block">
            Van'ın En hİJENİK Koltuk ve Halı Yıkama Fabrİkası
          </span>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#071126] leading-tight mb-6 opacity-0 animate-fade-in-up delay-100 whitespace-nowrap">
  Kusursuz <span className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 bg-clip-text text-transparent">İpek</span> Dokunuşu
</h1>
          

<div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto opacity-0 animate-fade-in-up delay-350">
  {/* Randevu Oluştur - Blur ve Gold Gölge Efektli */}
  <a 
    href="https://wa.me/905300799622" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="group w-full h-[60px] bg-[#071126]/90 backdrop-blur-md text-white font-bold px-8 rounded-2xl shadow-lg transition-all duration-300 ease-out flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(217,119,6,0.45)] hover:border-amber-500/40 border border-amber-500/20 text-lg"
  >
    <span>Randevu Oluştur</span>
  </a>

  {/* Hizmetleri İncele - Çerçevesiz, Eşit Boyutta ve Gold Hareketli Ok Efektli */}
  <a 
    href="#hizmetler" 
    className="group w-full h-[60px] bg-transparent hover:bg-slate-50/50 text-[#071126] font-bold px-8 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 text-lg"
  >
    <span>Hizmetleri İncele</span>
    <svg 
      className="w-5 h-5 transform transition-transform duration-300 ease-in-out group-hover:translate-x-2 text-amber-500" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor" 
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  </a>
</div>
          {/* İstatistik Şeridi */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-xl opacity-0 animate-fade-in-up delay-350">
            <div className="border-r border-slate-100 last:border-none">
              <span className="text-2xl md:text-3xl font-black text-[#071126] block">5000+</span>
              <span className="text-xs text-slate-500 font-medium">Van'da Temizlenen Ürün</span>
            </div>
            <div className="border-r border-slate-100 last:border-none">
              <span className="text-2xl md:text-3xl font-black text-amber-500 block">%100</span>
              <span className="text-xs text-slate-500 font-medium">Müşteri Memnuniyeti</span>
            </div>
            <div className="border-r border-slate-100 last:border-none">
              <span className="text-2xl md:text-3xl font-black text-[#071126] block">7/24</span>
              <span className="text-xs text-slate-500 font-medium">Hızlı Servis & Destek</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-black text-amber-500 block">5+ Yıl</span>
              <span className="text-xs text-slate-500 font-medium">Sektörel Deneyim</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HİZMETLERİMİZ */}
      <section id="hizmetler" className="max-w-6xl mx-auto py-24 px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#071126] tracking-tight">Van Profesyonel Temizlik Hizmetleri</h2>
          <p className="text-slate-500 mt-2 text-sm max-w-xl mx-auto">Van İpekyolu, Edremit ve Tuşba ilçelerinde derinlemesine hijyen çözümleri.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { b: "🛋️", t: "Van Koltuk Yıkama", d: "Yerinde koltuk yıkama teknolojimizle kumaşların en derinindeki lekeleri ve bakterileri vakumla yok ediyoruz." },
            { b: "🧺", t: "Van Halı Yıkama", d: "Özel toz alma ve otomatik yıkama parkurumuzla halılarınızı ilk günkü parlaklığına kavuşturuyoruz." },
            { b: "🛏️", t: "Yatak & Yorgan Yıkama", d: "Yataklarda zamanla biriken mite ve ev tozlarını özel antibakteriyel bitkisel şampuanlarla temizliyoruz." },
            { b: "🚗", t: "Araç Koltuk Yıkama", d: "Otomobilinizin koltuk, taban ve tavan döşemelerini yerinde titizlikle kir ve kokulardan arındırıyoruz." }
          ].map((h, i) => (
            <div key={i} className="bg-slate-50/50 hover:bg-white p-8 rounded-3xl border border-slate-100 hover:border-amber-500/30 shadow-sm hover:shadow-xl transition-all duration-350 group">
              <span className="text-4xl block mb-4 group-hover:scale-110 transition duration-300">{h.b}</span>
              <h3 className="text-xl font-bold text-[#071126] mb-2">{h.t}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{h.d}</p>
              <a href="https://wa.me/905300799622" className="text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors duration-300 uppercase tracking-wider">Hemen Fiyat Al &rarr;</a>
            </div>
          ))}
        </div>
      </section>
      

      {/* 5. 5 ADIMDA HİJYEN SÜRECİ */}
      <section id="nasil-yikiyoruz" className="bg-slate-50 py-24 px-4 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#071126] tracking-tight">5 Adımda Kusursuz Koltuk Temizliği</h2>
            <p className="text-slate-500 mt-2">İpek Koltuk Yıkama Van uzman ekibinin titiz çalışma sistemi.</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { n: "01", t: "Ücretsiz Servis", d: "Van Merkez ilçelerinden tam zamanında adresinize geliyor, ürünlerinizi güvenle işleme alıyoruz." },
              { n: "02", t: "Derin Vakumlama", d: "Yıkama öncesi yüzeydeki tüm toz, saç ve katı pislikleri sanayi tipi güçlü vakumla çekiyoruz." },
              { n: "03", t: "Leke Fırçalama", d: "Kumaş yapısına uygun bitkisel şampuanlar dökerek lekeli bölgeleri hassasça fırçalıyoruz." },
              { n: "04", t: "Durulama & Emiş", d: "Koltuk ve halılara temiz su verip kirli suyu %95 oranında geri çekerek hızlı kuruma sağlıyoruz." },
              { n: "05", t: "Parfüm & Teslim", d: "Son kalite kontrolleri yapılan ürünlerinizi özel parfümler sıkarak tertemiz teslim ediyoruz." }
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-3xl font-black text-amber-500 block mb-3">{s.n}</span>
                <h4 className="font-bold text-base text-[#071126] mb-2">{s.t}</h4>
                <p className="text-slate-600 text-xs leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UZMAN LEKE REHBERİ */}
      <section id="leke-rehberi" className="max-w-6xl mx-auto py-24 px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#071126] tracking-tight">Leke Oluştuğunda Panik Yapmayın</h2>
          <p className="text-slate-500 mt-2">Van koltuk yıkama uzmanından hayat kurtaran profesyonel tavsiyeler.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { l: "☕ Çay & Kahve Lekesi", tav: "Kesinlikle sıcak su sürmeyin. Kuru bir bez veya kağıt havluyla tampon yaparak fazla sıvıyı çektirin." },
            { l: "🍇 Nar & Meyve Suyu", tav: "Marketten alınan kalitesiz leke çıkarıcıları sıkmayın, lekeyi sabitleştirir. Hafif nemli bezle dıştan içe silin." },
            { l: "🍕 Yağlı Yemek Lekeleri", tav: "Lekenin üzerine hemen biraz tuz serpiştirin. Tuz yağı emecektir. Ovalamadan profesyonel destek isteyin." },
            { l: "🐾 Evcit Hayvan Lekesi", tav: "Koku ve kalıcı iz kalmaması için kurumasını beklemeden derin vakumlu antibakteriyel işlem uygulanmalıdır." }
          ].map((leke, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm border-l-amber-500 border-l-4">
              <h4 className="font-bold text-[#071126] mb-2 text-base">{leke.l}</h4>
              <p className="text-slate-600 text-xs leading-relaxed">{leke.tav}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. KURUMSAL FOOTER (LACİVERT & GOLD DETAYLAR) */}
      <footer id="iletisim" className="bg-[#071126] text-slate-300 pt-20 pb-10 px-4 relative border-t border-amber-500/20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 mb-16">
          
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1">
                <span className="text-[#071126] font-black text-xs">İPEK</span>
              </div>
              <h3 className="text-white font-black text-lg tracking-wider">İPEK VAN TEMİZLİK</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              **İpek Van Koltuk Yıkama** olarak Van genelinde son teknoloji cihazlarımız ve profesyonel kadromuzla derinlemesine hijyen sunuyoruz.
            </p>
            <p className="text-xs text-amber-500 mt-4 font-semibold">Web: ipekkoltukyikama.com</p>
            
            {/* SOSYAL MEDYA LOGOLARI */}
            <div className="mt-6">
              <h4 className="text-xs uppercase text-slate-400 tracking-wider font-bold mb-3">Bizi Sosyal Medyada Takip Edin</h4>
              <div className="flex items-center space-x-4">
                
                {/* Facebook Logosu */}
                <a 
                  href="https://www.facebook.com/ipekkoltukyikama65" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-500 hover:text-[#071126] flex items-center justify-center transition-all duration-300 shadow-md group"
                  title="Facebook Sayfamız"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>

                {/* Instagram Logosu */}
                <a 
                  href="https://www.instagram.com/ipekkoltukyikama65/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-500 hover:text-[#071126] flex items-center justify-center transition-all duration-300 shadow-md group"
                  title="Instagram Hesabımız"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0 3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* WhatsApp Logosu */}
                <a 
                  href="https://wa.me/905300799622" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md group"
                  title="WhatsApp'tan Yazın"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.456L0 24zm6.59-3.571c1.6.95 3.388 1.45 5.216 1.452 5.518 0 10.006-4.427 10.009-9.875.002-2.638-1.022-5.121-2.885-6.986C17.062 3.155 14.578 2.13 11.995 2.13 6.476 2.13 1.99 6.557 1.987 12.006c-.001 1.875.495 3.706 1.44 5.31l-.992 3.625 3.712-.974z"/>
                  </svg>
                </a>

              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-6 border-l-2 border-amber-500 pl-3">Müşteri İletişim</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center space-x-3">
                <span className="text-amber-500">📞</span>
                <div>
                  <span className="text-xs text-slate-400 block">Telefon Numaramız</span>
                  <a href="tel:+905300799622" className="text-white font-bold hover:text-amber-500 transition-colors duration-300">0530 079 96 22</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-emerald-400">💬</span>
                <div>
                  <span className="text-xs text-slate-400 block">7/24 WhatsApp Destek</span>
                  <a href="https://wa.me/905300799622" className="text-white font-bold hover:text-emerald-400 transition-colors duration-300">0530 079 96 22</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-amber-500">📍</span>
                <div>
                  <span className="text-xs text-slate-400 block">Hizmet Alanı</span>
                  <span className="text-slate-200">İpekyolu, Edremit, Tuşba / Van</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-6 border-l-2 border-amber-500 pl-3">Çalışma Saatleri</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Hafta İçi & Cumartesi:</span>
                <span className="text-white font-medium">08:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Pazar Günü:</span>
                <span className="text-amber-500 font-semibold">09:00 - 17:00</span>
              </li>
              <li className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs text-center font-medium p-2.5 rounded-xl mt-4">
                ✨ Pazar Günleri De Dahil Van Geneli Kesintisiz Hizmet!
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ipekkoltukyikama.com - Tüm Hakları Saklıdır.</p>
        </div>
      </footer>

    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function IntroductionToDentistry() {
  const [lang, setLang] = useState('bn')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const content = {
    bn: {
      brandName: 'ডাঃ আসির মোসাদ্দেক সাকিব',
      brandSub: 'ওরাল এন্ড ডেন্টাল সার্জন',
      aboutDentistryMenu: 'ডেন্টিস্ট্রি সম্পর্কে',
      pageTitle: 'ডেন্টিস্ট্রি পরিচিতি',
      historyBox: {
        id: 'dent-01',
        title: 'ডেন্টিস্ট্রির ইতিহাস',
        desc: 'প্রাচীনকাল থেকে আধুনিক চিকিৎসা বিজ্ঞান পর্যন্ত ডেন্টিস্ট্রির ক্রমবিকাশ, দাঁত ও মুখের চিকিৎসার ঐতিহাসিক পথচলা এবং আধুনিক প্রযুক্তির সংযোজন।'
      },
      branchesHeading: 'ডেন্টিস্ট্রির প্রধান শাখা সমূহ',
      branches: [
        {
          id: 'dent-02',
          title: 'কনজারভেটিভ ডেন্টিস্ট্রি',
          desc: 'দাঁতের ক্ষয় বা ক্যাভিটি রোধ, ফিলিং, রুট ক্যানাল থেরাপি ও নান্দনিক চিকিৎসার মাধ্যমে প্রাকৃতিক দাঁত সংরক্ষণ।'
        },
        {
          id: 'dent-03',
          title: 'ম্যাক্সিলোফেসিয়াল সার্জারি',
          desc: 'আককেল দাঁত অপসারণ, চোয়াল ও মুখগহ্বরের সার্জারি, সিস্ট বা টিউমার চিকিৎসা এবং আঘাতজনিত জটিলতার সার্জিক্যাল সমাধান।'
        },
        {
          id: 'dent-04',
          title: 'অর্থোডন্টিক ডেন্টিস্ট্রি',
          desc: 'আঁকাবাঁকা বা ফাঁকা দাঁত সোজা করা, চোয়ালের সামঞ্জস্য রক্ষা এবং ব্রেসেস বা অ্যালাইনারের মাধ্যমে সঠিক কামড় ও হাসির সৌন্দর্য গঠন।'
        },
        {
          id: 'dent-05',
          title: 'প্রস্থোডন্টিক ডেন্টিস্ট্রি',
          desc: 'হারিয়ে যাওয়া দাঁতের পরিবর্তে ক্রাউন, ব্রিজ, ডেঞ্চার ও ডেন্টাল ইমপ্ল্যান্টের মাধ্যমে কার্যকারিতা ও মুখের গঠন পুনরুদ্ধার।'
        },
        {
          id: 'dent-06',
          title: 'পেডিয়াট্রিক ডেন্টিস্ট্রি',
          desc: 'শিশু ও কিশোরদের দুধ দাঁত এবং স্থায়ী দাঁতের যত্ন, ক্যাভিটি প্রতিরোধ ও কোমল পরিবেশে শিশুদের ডেন্টাল চিকিৎসা।'
        }
      ]
    },
    en: {
      brandName: 'Dr. Asir Mosaddeque Sakib',
      brandSub: 'Oral & Dental Surgeon',
      aboutDentistryMenu: 'About Dentistry',
      pageTitle: 'Introduction to Dentistry',
      historyBox: {
        id: 'dent-01',
        title: 'History of Dentistry',
        desc: 'The evolution of dentistry from ancient oral care practices to modern clinical science and advanced dental technology.'
      },
      branchesHeading: 'Major Branches of Dentistry',
      branches: [
        {
          id: 'dent-02',
          title: 'Conservative Dentistry',
          desc: 'Preserving natural teeth through caries management, restorations, root canal care, and aesthetic tooth conservation.'
        },
        {
          id: 'dent-03',
          title: 'Maxillofacial Surgery',
          desc: 'Impacted wisdom tooth removal, oral and jaw surgeries, pathology management, and surgical care for facial trauma.'
        },
        {
          id: 'dent-04',
          title: 'Orthodontic Dentistry',
          desc: 'Aligning crooked or spaced teeth, guiding jaw growth, and improving bite alignment and smile aesthetics.'
        },
        {
          id: 'dent-05',
          title: 'Prosthodontic Dentistry',
          desc: 'Restoring missing teeth and oral function with crowns, bridges, dentures, and implant-supported prostheses.'
        },
        {
          id: 'dent-06',
          title: 'Pediatric Dentistry',
          desc: 'Preventive and restorative dental care tailored for infants, children, and adolescents in a gentle setting.'
        }
      ]
    }
  }

  const navLinks = [
    { href: '/', labelBn: 'হোম', labelEn: 'Home', isCurrent: false },
    { href: '/#about-section', labelBn: 'আমাদের সম্পর্কে', labelEn: 'About Us', isCurrent: false },
    {
      href: '/introduction-to-dentistry',
      labelBn: content[lang].aboutDentistryMenu,
      labelEn: content[lang].aboutDentistryMenu,
      isCurrent: true
    },
    { href: '/services', labelBn: 'সার্ভিস সমূহ', labelEn: 'Services', isCurrent: false },
    { href: '/gallery', labelBn: 'গ্যালারি', labelEn: 'Gallery', isCurrent: false },
    { href: '/#contact-section', labelBn: 'যোগাযোগ', labelEn: 'Contact Us', isCurrent: false },
  ]

  const renderPhotoBox = (id, title) => (
    <div className="w-full h-52 sm:h-56 bg-[#F7F5F0] relative overflow-hidden border-b border-[#E6DFD5]">
      <span className="pointer-events-none select-none absolute inset-0 flex items-center justify-center px-3 text-center text-xs font-semibold text-[#5C5852]/70 tracking-wide">
        {lang === 'bn' ? 'ছবির স্থান (public/dentistry)' : 'Photo Slot (public/dentistry)'}
      </span>
      <img
        src={`/dentistry/${id}.jpg`}
        alt={title}
        className="w-full h-full object-cover object-center block group-hover:scale-105 transition duration-500 relative z-10"
        onError={(e) => {
          if (!e.currentTarget.dataset.triedJpeg) {
            e.currentTarget.dataset.triedJpeg = 'true'
            e.currentTarget.src = `/dentistry/${id}.jpeg`
          } else {
            e.currentTarget.style.display = 'none'
          }
        }}
      />
    </div>
  )

  return (
    <main
      data-lang={lang}
      className="font-body-ui min-h-screen relative py-6 px-4 md:px-12 transition-colors duration-300 scroll-smooth bg-[#F7F5F0] text-[#2C2A29] overflow-x-clip"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />

      {/* ন্যাভিগেশন বার */}
      <header className="max-w-7xl mx-auto mb-8 sticky top-4 z-50 p-4 md:px-8 rounded-2xl backdrop-blur-md flex items-center justify-between gap-2 border border-[#E6DFD5] bg-[#FCFBF9]/95 transition-colors duration-300">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 shrink-0 rounded-full bg-[#2C2A29] text-[#F7F5F0] flex items-center justify-center text-lg border border-[#A68A64]/40">
            🦷
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-sm sm:text-base md:text-xl tracking-tight truncate text-[#2C2A29]">
              {content[lang].brandName}
            </span>
            <span className="text-[10px] font-semibold text-[#A68A64] uppercase tracking-wider truncate">
              {content[lang].brandSub}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 font-medium text-sm text-[#5C5852]">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.isCurrent
                  ? 'text-[#2C2A29] font-semibold border-b border-[#A68A64] pb-0.5 transition-colors duration-300'
                  : 'hover:text-[#A68A64] transition-colors duration-300'
              }
            >
              {lang === 'bn' ? item.labelBn : item.labelEn}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:border-[#A68A64] text-[#2C2A29] transition-colors duration-300 flex items-center gap-1.5 text-xs md:text-sm cursor-pointer select-none"
          >
            <span>🌐</span>
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] flex items-center justify-center text-base sm:text-lg cursor-pointer focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* হ্যামবার্গার / মোবাইল ড্রপডাউন মেনু */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-x-4 top-[88px] z-50 p-4 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] shadow-xl space-y-2 font-semibold text-sm text-[#2C2A29] max-h-[75vh] overflow-y-auto"
        >
          {navLinks.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 px-3 rounded-xl transition-colors ${
                idx < navLinks.length - 1 ? 'border-b border-[#E6DFD5]' : ''
              } ${
                item.isCurrent ? 'text-[#A68A64]' : 'text-[#5C5852] hover:text-[#2C2A29]'
              }`}
            >
              {lang === 'bn' ? item.labelBn : item.labelEn}
            </Link>
          ))}
        </nav>
      )}

      {/* মূল কন্টেন্ট সেকশন */}
      <section className="max-w-7xl mx-auto space-y-8 mb-16">
        {/* ছোট টাইটেল বক্স: ডেন্টিস্ট্রি পরিচিতি */}
        <div className="max-w-xl mx-auto px-6 py-4 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-center transition-colors duration-300">
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#2C2A29]">
            {content[lang].pageTitle}
          </h1>
        </div>

        {/* ১ম বক্স: ডেন্টিস্ট্রির ইতিহাস */}
        <article className="max-w-3xl mx-auto rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] hover:border-[#A68A64] transition-all duration-300 overflow-hidden group">
          {renderPhotoBox(content[lang].historyBox.id, content[lang].historyBox.title)}
          <div className="p-6 md:p-8 space-y-2.5">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-[#2C2A29] group-hover:text-[#A68A64] transition-colors duration-300">
              {content[lang].historyBox.title}
            </h2>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[#5C5852]">
              {content[lang].historyBox.desc}
            </p>
          </div>
        </article>

        {/* সেকশন হেডিং বক্স: ডেন্টিস্ট্রির প্রধান শাখা সমূহ */}
        <div className="p-5 md:p-6 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-center transition-colors duration-300">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#2C2A29]">
            {content[lang].branchesHeading}
          </h2>
        </div>

        {/* ২য় থেকে ৬ষ্ঠ বক্স (মোট ৬টি বক্সের বাকি ৫টি শাখা) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {content[lang].branches.map((branch) => (
            <article
              key={branch.id}
              className="rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] hover:border-[#A68A64] transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {renderPhotoBox(branch.id, branch.title)}
              <div className="p-6 flex-1 flex flex-col justify-start space-y-2.5">
                <h3 className="font-heading text-lg md:text-xl font-bold text-[#2C2A29] leading-snug group-hover:text-[#A68A64] transition-colors duration-300">
                  {branch.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#5C5852]">
                  {branch.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ফুটার */}
      <footer className="max-w-7xl mx-auto bg-[#2C2A29] text-[#D8CFC4] py-6 px-6 rounded-2xl border border-[#A68A64]/25 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D8CFC4]/75 gap-4">
        <p>© 2026 Dr. Sakib Dental Care. All rights reserved.</p>
        <p className="font-medium text-[#A68A64]">
          developed by own(Dr. Asir Mosaddeque Sakib)
        </p>
      </footer>
    </main>
  )
}
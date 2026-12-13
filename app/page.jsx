'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ejdewrkkadndjlspmhyj.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_mcnw0osdruKLepukigC4Zw_JwEojZh7'
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default function Home() {
  const [lang, setLang] = useState('bn')
  const [availableDates, setAvailableDates] = useState([])
  const [bookedSlotsCount, setBookedSlotsCount] = useState({})
  const [loading, setLoading] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [showAboutModal, setShowAboutModal] = useState(false)
  const [isAboutExpanded, setIsAboutExpanded] = useState(false)
  const [expandedTips, setExpandedTips] = useState({})
  const [selectedVideo, setSelectedVideo] = useState(null)

  const [isFriday, setIsFriday] = useState(false)
  const [chamberStatusText, setChamberStatusText] = useState('')
  const [isChamberOpenNow, setIsChamberOpenNow] = useState(false)
  const [showChamberClosedModal, setShowChamberClosedModal] = useState(false)
  const initialNoticeShownRef = useRef(false)
  const fridayPopupShownRef = useRef(false)
  const [chamberNotice, setChamberNotice] = useState({
    isClosed: false,
    titleBn: 'জরুরি নোটিশ: চেম্বার বন্ধ সংক্রান্ত',
    titleEn: 'Important Notice: Chamber Closure',
    messageBn: '',
    messageEn: ''
  })

  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showPopupBooking, setShowPopupBooking] = useState(false)

  // পেশেন্ট রিভিউ সাবমিট মোডাল ও স্টেট
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviewsList, setReviewsList] = useState([])
  const [reviewForm, setReviewForm] = useState({
    patient_name: '',
    location: '',
    review_text: '',
    rating: 5
  })
  const [reviewSubmitting, setReviewSubmitting] = useState(false)

  const [customAlert, setCustomAlert] = useState({ show: false, message: '' })

  const [formData, setFormData] = useState({
    patient_name: '',
    age: '',
    phone: '',
    service: '',
    appointment_date: '',
    appointment_time: ''
  })

  const fridayNoticeBn =
    'আমাদের ওয়েবসাইটে আপনাকে স্বাগতম। শুক্রবার আমাদের চেম্বার এর কার্যক্রম সম্পূর্ণ বন্ধ থাকে। আগামীকাল শনিবার সকাল ৭ টা থেকে অনলাইনে এপয়েন্টমেন্ট নেয়া যাবে। ধন্যবাদ।'
  const fridayNoticeEn =
    'Welcome to our website. Our chamber remains completely closed on Friday. Online appointments will be available starting tomorrow, Saturday, at 7:00 AM. Thank you.'

  const aboutParagraphsBn = [
    'আমাদের ডেন্টাল ওয়েবসাইটে আপনাকে স্বাগতম!',
    'সুস্থ দাঁত ও আত্মবিশ্বাসী হাসি আপনার সুস্বাস্থ্য ও উন্নত ব্যক্তিত্ব প্রকাশের অন্যতম সহায়ক। দাঁত ও মুখের যত্ন শরীরের অন্যান্য অঙ্গের স্বাস্থ্যের সাথে অত্যন্ত ঘনিষ্ঠভাবে সম্পর্কিত। আধুনিক গবেষণাপত্রে দেখা যাচ্ছে যে ডায়াবেটিস, হৃদরোগ এবং আলঝেইমার্স ও পারকিনসন\'স ডিজিজের মত মস্তিষ্কের কিছু জটিল রোগ দাঁতের রোগের সাথে ওতপ্রোতভাবে জড়িত। বাংলাদেশের বিশাল জনসংখ্যা, লোকজনের দাঁত সম্পর্কে কম সচেতনতা ও সর্বোপরি প্রয়োজনীয় অভিজ্ঞ ডেন্টাল সার্জনের স্বল্পতার কারণে বাংলাদেশের বিপুল সংখ্যক জনগন সঠিক দাঁতের চিকিৎসা থেকে বঞ্চিত।',
    'অভিজ্ঞ রেজিস্টার্ড চিকিৎসকের সাহায্যে দাঁতের উন্নত চিকিৎসা তুলনামূলক কম খরচে আপনাদের দোরগোড়ায় পৌঁছে দেওয়ার জন্য চট্টগ্রামের পটিয়া উপজেলার প্রাণকেন্দ্রে ২০১৭ সালে প্রতিষ্ঠিত হয় আমাদের চেম্বার। আমাদের প্রধান কনসালটেন্ট ডাঃ আসির মোসাদ্দেক সাকিব দীর্ঘ ১০ বছরের অধিক সময় ধরে দক্ষতা, নিষ্ঠা ও নির্ভরযোগ্যতার সাথে ডেন্টাল চিকিৎসা সেবা দিয়ে আসছেন। ডাঃ সাকিব ২০১৬ সালে চট্টগ্রাম মেডিকেল কলেজ-ডেন্টাল ইউনিট থেকে সফলতার সাথে Bachelor of dental surgery (BDS) ডিগ্রী অর্জন করেন। এরপর দেশি ও আন্তর্জাতিক বিভিন্ন ট্রেনিংয়ের মাধ্যমে কসমেটিক ডেন্টিস্ট্রি, ইম্পান্টোলজি, অত্যাধুনিক রুট ক্যানাল ট্রিটমেন্ট, লেজার ডেন্টিস্ট্রি ইত্যাদি সেক্টরে বিশেষ দক্ষতা অর্জন করেন। ডাঃ সাকিব বিগত দশ বছরে প্রায় ৬০০০ এর অধিক রোগীর ডেন্টাল ট্রিটমেন্ট সফলতার সাথে সম্পন্ন করেছেন।',
    'আন্তর্জাতিক গাইডলাইন অনুসারে সমস্ত প্রকার সার্জিক্যাল জিনিসের জীবাণুমুক্তকরণ (অটোক্লেভ বা আধুনিক স্টেরিলাইজেশন পদ্ধতি) , নিজস্ব ডিজিটাল ডেন্টাল এক্স-রে(RVG), অত্যাধুনিক পদ্ধতিতে অটোমেটিক রোটারি মেশিনের সাহায্যে নিঁখুত রুট ক্যানাল ট্রিটমেন্ট, কসমেটিক ফিলিং এর মাধ্যমে চমৎকার স্মাইল ডিজাইনিং, অত্যন্ত দক্ষভাবে সার্জিক্যাল চিকিৎসা, অত্যাধুনিক মেডিকেশন ও অবশকরণ পদ্ধতির মাধ্যমে তাৎক্ষনিক তীব্র ব্যথা নিরাময় - আমাদের অনন্য বৈশিষ্ট্য।',
    'গুরুতর অসুস্থ বৃদ্ধ রোগী, গর্ভবতী মহিলা, ছোট শিশু ও দাঁতের চিকিৎসা সম্পর্কে ভীত রোগীদের চিকিৎসা সেবা দেওয়া খুব চ্যালেঞ্জিং। এসব চ্যালেঞ্জিং কাজ আমাদের চেম্বারে প্রতিনিয়ত দক্ষতার সাথে সম্পন্ন করা হয়।',
    'দক্ষ এসিস্ট্যান্সি, বন্ধুসুলভ পরিবেশ, প্রতিটি রোগীকে পর্যাপ্ত সময় দেয়া, প্রতিটি চিকিৎসার পদ্ধতি ও খরচ বিশ্লেষণ করে বুঝিয়ে দেয়া, চিকিৎসার পূর্ব প্রস্তুতি ও চিকিৎসা পরবর্তী সতর্কতা ও নির্দেশনা সম্পর্কে রোগীকে সচেতন করে দেয়া, বিকল্প কোন চিকিৎসা থাকলে তা রোগীকে জানিয়ে দেয়া, ডায়াবেটিস-হৃদরোগ-লিভার-কিডনি এবং রক্তের কোন রোগ থেকে থাকলে সেগুলোর জন্য প্রয়োজনীয় পরীক্ষা-নিরীক্ষা করে চিকিৎসা শুরু করা ইত্যাদি বৈশিষ্ট্য আমাদের চেম্বারকে অনন্য করে তুলেছে।',
    'রোগীদের জন্য এই ওয়েবসাইটে তাদের চিকিৎসার সমস্ত ডকুমেন্ট,পেমেন্ট স্লিপ ও অন্যান্য টেস্টের রিপোর্ট -সবকিছু অনলাইনে ফ্রি যেকোন সময়ে ডাউনলোড করার ব্যবস্থা রয়েছে। জরুরী ভিত্তিতে ডাক্তারের সাথে যেকোন সময় সরাসরি অনলাইনে যোগাযোগের জন্য ব্যবস্থাও রয়েছে ওয়েবসাইটে।',
    'আপনি ও আপনার পরিবারের দাঁত ও মুখের সুরক্ষায় আজই আমাদের এপয়েন্টমেন্ট নিন। ব্যথামুক্ত সুস্থ সাবলীল হাসি নিয়ে বাড়ি ফিরুন!'
  ]

  const aboutParagraphsEn = [
    'Welcome to our dental website!',
    'Healthy teeth and a confident smile are essential expressions of good health and a strong personality. Oral and dental care is closely connected to the health of other systems in the body. Modern research shows that complex conditions such as diabetes, heart disease, and neurological disorders like Alzheimer’s and Parkinson’s disease are closely linked to dental diseases. Because of Bangladesh’s large population, limited dental awareness, and a shortage of experienced dental surgeons, a vast number of people are deprived of proper dental care.',
    'Our chamber was established in 2017 at the heart of Patiya Upazila, Chattogram, to bring quality dental treatment closer to people at a comparatively affordable cost under experienced registered surgeons. Our chief consultant, Dr. Asir Mosaddeque Sakib, has been providing dental care with skill, dedication, and reliability for over 10 years. Dr. Sakib earned his Bachelor of Dental Surgery (BDS) degree from Chittagong Medical College Dental Unit in 2016 and later developed specialized expertise in cosmetic dentistry, implantology, advanced root canal treatment, and laser dentistry through local and international training. Over the past decade, Dr. Sakib has successfully completed dental treatment for approximately 6,000+ patients.',
    'Sterilization of all surgical instruments following international guidelines (autoclave or modern sterilization methods), an in-house digital dental X-ray (RVG), precise root canal treatment using modern automatic rotary machines, aesthetic smile designing through cosmetic fillings, skilled surgical care, and rapid relief from severe pain through modern medication and anesthesia are our signature strengths.',
    'Treating critically ill elderly patients, pregnant women, young children, and patients who feel anxious about dental procedures is challenging, and our chamber handles these cases with consistent care and skill.',
    'Skilled assistance, a friendly environment, giving adequate time to every patient, explaining treatment procedures and costs clearly, raising awareness about pre-treatment preparation and post-treatment precautions, informing patients about alternative options when available, and starting treatment after necessary medical investigations for conditions such as diabetes, heart disease, liver, kidney, or blood disorders make our chamber unique.',
    'Through this website, patients can download all their treatment documents, payment slips, and test reports online free of charge at any time, and there is also a provision to contact the doctor directly online in emergencies.',
    'Book your appointment today to protect the teeth and oral health of you and your family, and return home with a pain-free, healthy, natural smile!'
  ]

  const toggleTipExpand = (idx) => {
    setExpandedTips((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }))
  }

  // লেখার ভেতরের ১) ২) পয়েন্ট এবং বাংলা লেখার হেল্পার
  const renderFormattedTipText = (text) => {
    const lines = text.split('\n')
    if (lines.length === 1) {
      return <span>{text}</span>
    }

    return lines.map((line, idx) => {
      const match = line.match(/^([০-৯0-9]+\s*\))\s*(.*)$/)
      if (!match) {
        return (
          <span key={idx} className="block mt-1.5">
            {line}
          </span>
        )
      }
      return (
        <span key={idx} className="block mb-1.5 last:mb-0">
          <span className="mr-1">{match[1]}</span>
          <span>{match[2]}</span>
        </span>
      )
    })
  }

  const fetchBookingsCount = async () => {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('appointment_date, appointment_time, patient_type')

      if (error) {
        console.error('Error fetching bookings:', error)
        return
      }

      const counts = {}
      ;(data || []).forEach((item) => {
        const key = `${item.appointment_date}|${item.appointment_time}`
        if (!counts[key]) {
          counts[key] = { total: 0, new: 0, old: 0 }
        }
        counts[key].total += 1
        if (item.patient_type === 'new') {
          counts[key].new += 1
        } else {
          counts[key].old += 1
        }
      })
      setBookedSlotsCount(counts)
    } catch (err) {
      console.error('Error:', err)
    }
  }

  const fetchLiveNotice = async () => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('id', 'chamber_notice')
        .single()

      if (data && !error) {
        const isClosedNow = Boolean(data.is_closed)
        setChamberNotice({
          isClosed: isClosedNow,
          titleBn: data.title_bn || 'জরুরি নোটিশ: চেম্বার বন্ধ সংক্রান্ত',
          titleEn: data.title_en || 'Important Notice: Chamber Closure',
          messageBn: data.message_bn || '',
          messageEn: data.message_en || ''
        })
        if (isClosedNow && !initialNoticeShownRef.current) {
          initialNoticeShownRef.current = true
          setShowChamberClosedModal(true)
        } else if (!isClosedNow) {
          initialNoticeShownRef.current = false
          setShowChamberClosedModal(false)
        }
      }
    } catch (err) {
      console.error('Error fetching live notice:', err)
    }
  }

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('patient_reviews')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching reviews:', error)
        return
      }

      if (data && data.length > 0) {
        setReviewsList(data)
      } else {
        setReviewsList([
          {
            patient_name: lang === 'bn' ? 'মোহাম্মদ আলী' : 'Mohammad Ali',
            location: lang === 'bn' ? 'পটিয়া, চট্টগ্রাম' : 'Patiya, Chattogram',
            review_text:
              lang === 'bn'
                ? 'ডাক্তার সাহেব ভীষণ যত্ন নিয়ে আমার রুট ক্যানাল চিকিৎসা করেছেন। কোনো ধরনের ব্যথা ছাড়াই কাজটি সম্পন্ন হয়েছে।'
                : 'Doctor Sakib took great care during my root canal treatment. It was completely painless.',
            rating: 5,
            created_at: new Date().toISOString()
          }
        ])
      }
    } catch (err) {
      console.error('Error:', err)
    }
  }

  useEffect(() => {
    fetchBookingsCount()

    const channel = supabase
      .channel('realtime-appointments-live')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments'
        },
        () => {
          fetchBookingsCount()
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('Realtime connected to appointments table')
        }
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    const checkChamberStatus = (shouldOpenFridayPopup = false) => {
      const now = new Date()
      const bdTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }))

      const day = bdTime.getDay() // 5 = Friday
      const fridayNow = day === 5
      setIsFriday(fridayNow)

      const hours = bdTime.getHours()
      const minutes = bdTime.getMinutes()
      const currentTimeInMinutes = hours * 60 + minutes

      const isOpenTime =
        !fridayNow &&
        currentTimeInMinutes >= 990 &&
        currentTimeInMinutes <= 1290

      setIsChamberOpenNow(isOpenTime)

      if (fridayNow) {
        setChamberStatusText(
          lang === 'bn'
            ? 'আজ শুক্রবার, চেম্বার সম্পূর্ণ বন্ধ রয়েছে'
            : 'Today is Friday, the chamber is completely closed'
        )
        if (shouldOpenFridayPopup && !fridayPopupShownRef.current) {
          fridayPopupShownRef.current = true
          setCustomAlert({
            show: true,
            message: lang === 'bn' ? fridayNoticeBn : fridayNoticeEn
          })
        }
      } else if (lang === 'bn') {
        setChamberStatusText(
          isOpenTime ? 'চেম্বার বর্তমানে খোলা রয়েছে' : 'চেম্বার বর্তমানে বন্ধ রয়েছে'
        )
      } else {
        setChamberStatusText(
          isOpenTime ? 'Chamber is currently open' : 'Chamber is currently closed'
        )
      }
    }

    checkChamberStatus(true)
    const interval = setInterval(() => checkChamberStatus(false), 60000)

    fetchLiveNotice()
    fetchReviews()

    return () => clearInterval(interval)
  }, [lang])

  useEffect(() => {
    const dates = []
    const daysListBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
    const monthsListBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']

    const daysListEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const monthsListEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

    const toBengaliNumber = (num) => {
      const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
      return num
        .toString()
        .split('')
        .map((digit) => (/\d/.test(digit) ? bnDigits[parseInt(digit, 10)] : digit))
        .join('')
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const currentDayOfWeek = today.getDay()

    let saturdayDate = new Date(today)
    if (currentDayOfWeek === 5) {
      saturdayDate.setDate(today.getDate() + 1)
    } else if (currentDayOfWeek === 6) {
      saturdayDate = new Date(today)
    } else {
      saturdayDate.setDate(today.getDate() - (currentDayOfWeek + 1))
    }

    for (let offset = 0; offset < 6; offset++) {
      const d = new Date(saturdayDate)
      d.setDate(saturdayDate.getDate() + offset)
      d.setHours(0, 0, 0, 0)

      const dayOfWeek = d.getDay()

      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      const value = `${year}-${month}-${day}`

      const isPast = d < today
      const isToday = d.getTime() === today.getTime()

      let label = ''

      if (lang === 'bn') {
        const bnDayName = daysListBn[dayOfWeek]
        const dayNum = toBengaliNumber(d.getDate())
        const bnMonthName = monthsListBn[d.getMonth()]
        const yearNum = toBengaliNumber(d.getFullYear())

        const dateStr = `${bnDayName}, ${dayNum} ${bnMonthName} ${yearNum}`
        label = isToday ? `আজ (${dateStr})` : isPast ? `${dateStr} (অতিক্রান্ত)` : dateStr
      } else {
        const enDayName = daysListEn[dayOfWeek]
        const dayNum = d.getDate()
        const enMonthName = monthsListEn[d.getMonth()]
        const yearNum = d.getFullYear()

        const dateStr = `${enDayName}, ${enMonthName} ${dayNum}, ${yearNum}`
        label = isToday ? `Today (${dateStr})` : isPast ? `${dateStr} (Passed)` : dateStr
      }

      dates.push({ value, label, isPast })
    }

    setAvailableDates(dates)
  }, [lang])

  const navItems = [
    {
      href: '/',
      icon: '/home.png',
      label: lang === 'bn' ? 'হোম' : 'Home',
      active: true,
      isButton: false
    },
    {
      href: '#about-section',
      icon: '/about_us.png',
      label: lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us',
      active: false,
      isButton: true,
      openAboutModal: true
    },
    {
      href: '/introduction-to-dentistry',
      icon: '/about_dentistry.png',
      label: lang === 'bn' ? 'ডেন্টিস্ট্রি সম্পর্কে' : 'About Dentistry',
      active: false,
      isButton: false
    },
    {
      href: '/services',
      icon: '/our_services.png',
      label: lang === 'bn' ? 'সার্ভিস সমূহ' : 'Services',
      active: false,
      isButton: false
    },
    {
      href: '/gallery',
      icon: '/gallery.png',
      label: lang === 'bn' ? 'গ্যালারি' : 'Gallery',
      active: false,
      isButton: false
    },
    {
      href: '#contact',
      icon: '/contact.png',
      label: lang === 'bn' ? 'যোগাযোগ' : 'Contact Us',
      active: false,
      isButton: true
    }
  ]

  const t = {
    bn: {
      heroTitle: 'বিশ্বস্ত ডেন্টাল সেবা ও সুন্দর হাসির নিশ্চয়তা',
      heroSub: 'চট্টগ্রাম মেডিকেল কলেজের অভিজ্ঞ চিকিৎসকের নিবিড় তত্ত্বাবধানে সর্বাধুনিক ডেন্টাল কেয়ার।',
      title: 'ডাঃ আসির মোসাদ্দেক সাকিব',
      subtitle: 'ওরাল এন্ড ডেন্টাল সার্জন',
      doctorInfo: 'বিডিএস (চট্টগ্রাম মেডিকেল কলেজ)\nবিএমডিসি রেজি. ৮২৬৩',
      addressText: 'আলম মেডিকেল হল, পটিয়া কলেজ সংলগ্ন আনোয়ারা বিকল্প সড়ক, বাস স্টেশন, পটিয়া, চট্টগ্রাম।',
      bookingMainBtn: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      prescriptionBtn: 'প্রেশক্রিপশন ও এক্স-রে ডাউনলোড',
      learnMoreBtn: 'বিস্তারিত জানুন',
      aboutHeading: 'আমাদের সম্পর্কে',
      aboutParagraphs: aboutParagraphsBn,
      readMoreBtn: 'আরও পড়ুন',
      showLessBtn: 'কম দেখুন',
      bookingTitle: 'অনলাইন অ্যাপয়েন্টমেন্ট বুকিং',
      bookingSub: 'শনিবার থেকে বৃহস্পতিবার (বিকাল ৪:৩০ টা - রাত ৯:৩০ টা)',
      patientName: 'রোগীর নাম *',
      patientNamePlaceholder: 'আপনার নাম লিখুন',
      ageLabel: 'বয়স *',
      agePlaceholder: 'যেমন: ৩২ বা ২৫ বছর',
      phoneLabel: 'মোবাইল নম্বর * (১১ ডিজিট)',
      serviceLabel: 'চিকিৎসার ধরণ *',
      serviceDefault: 'চিকিৎসার ধরণ নির্বাচন করুন',
      service1: 'দাঁতের নতুন সমস্যা নিয়ে দেখাব',
      service2: 'দাঁতের চিকিৎসা চলমান রয়েছে',
      service3: 'ওষুধ খাওয়ার পরে আমার চিকিৎসা শুরু হবে',
      service4: 'ওষুধ খাওয়ার পরেও ব্যথা কমছে না',
      dateLabel: 'পছন্দের তারিখ *',
      dateDefault: 'তারিখ নির্বাচন করুন',
      timeLabel: 'পছন্দের সময় *',
      timeDefault: 'সময় নির্বাচন করুন',
      submitBtn: 'অ্যাপয়েন্টমেন্ট সাবমিট করুন',
      submitting: 'জমা দেওয়া হচ্ছে...',
      successTitle: 'অভিনন্দন! বুকিং সফল হয়েছে',
      successMsg: 'আপনার অ্যাপয়েন্টমেন্ট আবেদনটি সফলভাবে জমা হয়েছে! শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।',
      closeModalBtn: 'ঠিক আছে',
      tipsTitle: 'দাঁতের যত্ন ও স্বাস্থ্য টিপস',
      whyUsTitle: 'কেন আপনার জন্য আমরাই?',
      videoTitle: 'দাঁতের যত্ন ও চিকিৎসা বিষয়ক সচেতনতামূলক ভিডিও',
      videoSub: '',
      reviewsTitle: 'রোগীদের রিভিউ ও মতামত',
      reviewsSub: 'আমাদের সেবা গ্রহণকারী সম্মানিত রোগীদের কিছু অভিজ্ঞতা ও মতামত',
      addReviewBtn: 'আপনার রিভিউ বা রেটিং দিন ⭐',
      reviewModalTitle: 'আপনার মূল্যবান মতামত দিন',
      reviewNameLabel: 'আপনার নাম *',
      locationLabel: 'আপনার এলাকা / ঠিকানা',
      ratingLabel: 'রেটিং নির্বাচন করুন *',
      reviewTextLabel: 'আপনার মন্তব্য / রিভিউ *',
      reviewSubmitBtn: 'রিভিউ সাবমিট করুন',
      reviewSubmitting: 'সাবমিট হচ্ছে...',
      bmdcTitle: 'বিএমডিসি রেজিষ্ট্রেশন যাচাইয়ের প্রয়োজনীয়তা',
      bmdcBody:
        'বাংলাদেশ সরকার কর্তৃক সকল বৈধ ও রেজিস্ট্রারড MBBS ও BDS চিকিৎসকদের রেজিষ্ট্রেশন নাম্বার দেয়ার জন্য স্বীকৃত প্রতিষ্ঠান হলো BANGLADESH MEDICAL & DENTAL COUNCIL যাকে সংক্ষেপে BMDC বা BM&DC বলা হয়। বাংলাদেশের সকল বৈধ প্রেকটিশনার বা চিকিৎসকের বিএমডিসি রেজিষ্ট্রেশন নাম্বার থাকা বাধ্যতামূলক। এই নাম্বার ছাড়া সকল প্রকার মেডিকেল ও সার্জিক্যাল চিকিৎসা প্রদান সম্পূর্ণভাবে নিষিদ্ধ ও আইনত দন্ডনীয় অপরাধ। যে কোন MBBS বা BDS ডাক্তারের অবশ্যই BMDC রেজিষ্ট্রেশন নাম্বার থাকবে। এই নাম্বারের সত্যতা যাচাইয়ের জন্য নিচের লিংকে প্রবেশ করে আপনার ডাক্তারের রেজিষ্ট্রেশন নাম্বার লিখে সার্চ করে দেখুন যে সব তথ্য মিল আছে কিনা। দন্ত চিকিৎসকের নাম্বার যাচাইয়ের জন্য BDS এবং মেডিসিন ও সার্জারির চিকিৎসকের নাম্বার যাচাইয়ের জন্য MBBS সিলেক্ট করবেন। এখানের কোন তথ্য মিল না থাকলে বা BMDC রেজিষ্ট্রেশন নাম্বার না থাকলে বুঝতে হবে আপনার সন্ধানকৃত ব্যক্তিটি একজন অবৈধ লাইসেন্সবিহীন প্রেকটিশনার।',
      bmdcBtn: 'BMDC রেজিষ্ট্রেশন নাম্বার যাচাইয়ের লিংক'
    },
    en: {
      heroTitle: 'Trustworthy Dental Services for a Healthy Smile',
      heroSub: 'Advanced dental treatment under the expert care of Chattogram Medical College surgeon.',
      title: 'Dr. Asir Mosaddeque Sakib',
      subtitle: 'Oral & Dental Surgeon',
      doctorInfo: 'BDS (Chittagong Medical College)\nBMDC reg. 8263',
      addressText: 'Alam Medical Hall, Beside Patiya Govt. College, Anwara Bypass Road, Bus Station, Patiya, Chattogram.',
      bookingMainBtn: 'Book an Appointment',
      prescriptionBtn: 'Download Prescription & X-Ray',
      learnMoreBtn: 'Learn More',
      aboutHeading: 'About Us',
      aboutParagraphs: aboutParagraphsEn,
      readMoreBtn: 'Read More',
      showLessBtn: 'Show Less',
      bookingTitle: 'Online Appointment Booking',
      bookingSub: 'Saturday to Thursday (4:30 PM - 9:30 PM)',
      patientName: 'Patient Name *',
      patientNamePlaceholder: 'Enter your name',
      ageLabel: 'Age *',
      agePlaceholder: 'e.g. 32',
      phoneLabel: 'Mobile Number * (11 Digits)',
      serviceLabel: 'Treatment Type *',
      serviceDefault: 'Select treatment type',
      service1: 'Consulting for new dental issue',
      service2: 'Ongoing dental treatment',
      service3: 'Treatment will start after taking medicine',
      service4: 'Pain persists even after taking medicine',
      dateLabel: 'Select Date *',
      dateDefault: 'Select Date',
      timeLabel: 'Preferred Time *',
      timeDefault: 'Select time',
      submitBtn: 'Book Appointment',
      submitting: 'Submitting...',
      successTitle: 'Congratulations! Booking Successful',
      successMsg: 'Your appointment request has been successfully submitted! We will contact you soon.',
      closeModalBtn: 'OK',
      tipsTitle: 'Dental Care & Health Tips',
      whyUsTitle: 'Why Choose Us?',
      videoTitle: 'Dental Care & Treatment Awareness Videos',
      videoSub: '',
      reviewsTitle: 'Patient Reviews & Testimonials',
      reviewsSub: 'Experiences and feedback from our valued patients',
      addReviewBtn: 'Give Your Review & Rating ⭐',
      reviewModalTitle: 'Share Your Valuable Feedback',
      reviewNameLabel: 'Your Name *',
      locationLabel: 'Your Location / Area',
      ratingLabel: 'Select Rating *',
      reviewTextLabel: 'Your Review / Comment *',
      reviewSubmitBtn: 'Submit Review',
      reviewSubmitting: 'Submitting...',
      bmdcTitle: 'Importance of Verifying BMDC Registration',
      bmdcBody:
        'Recognized by the Government of Bangladesh to issue registration numbers to all legitimate and registered MBBS and BDS practitioners is the BANGLADESH MEDICAL & DENTAL COUNCIL, abbreviated as BMDC or BM&DC. Having a BMDC registration number is mandatory for all valid medical and dental practitioners in Bangladesh. Providing medical or surgical treatment without this number is strictly prohibited and a punishable offense by law. Every MBBS or BDS doctor must have a valid BMDC registration number. To verify authenticity, visit the link below, enter the doctor’s registration number, and check if all details match. Select BDS to verify a dental surgeon or MBBS to verify a medicine/surgery practitioner. If no matching record is found or there is no BMDC registration number, the individual is an unlicensed and unauthorized practitioner.',
      bmdcBtn: 'Verify BMDC Registration Number'
    }
  }

  const rawTimes =
    lang === 'bn'
      ? [
          'বিকাল ৪:৩০ টা',
          'বিকাল ৫:০০ টা',
          'বিকাল ৫:৩০ টা',
          'সন্ধ্যা ৬:০০ টা',
          'সন্ধ্যা ৬:৩০ টা',
          'সন্ধ্যা ৭:০০ টা',
          'সন্ধ্যা ৭:৩০ টা',
          'রাত ৮:০০ টা',
          'রাত ৮:৩০ টা',
          'রাত ৯:০০ টা',
          'রাত ৯:৩০ টা'
        ]
      : [
          '4:30 PM',
          '5:00 PM',
          '5:30 PM',
          '6:00 PM',
          '6:30 PM',
          '7:00 PM',
          '7:30 PM',
          '8:00 PM',
          '8:30 PM',
          '9:00 PM',
          '9:30 PM'
        ]

  const handleOpenBooking = () => {
    if (isFriday) {
      setCustomAlert({
        show: true,
        message: lang === 'bn' ? fridayNoticeBn : fridayNoticeEn
      })
      return
    }

    if (chamberNotice.isClosed) {
      setShowChamberClosedModal(true)
      return
    }

    const now = new Date()
    const bdTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }))
    const currentHour = bdTime.getHours()

    if (currentHour < 7 || currentHour >= 21) {
      setCustomAlert({
        show: true,
        message:
          lang === 'bn'
            ? 'আমাদের সিরিয়াল নেয়ার সময় -সকাল ৭ টা থেকে রাত ৯ টা পর্যন্ত। অনুগ্রহপূর্বক সকাল ৭ টা থেকে আবার চেষ্টা করবেন। ধন্যবাদ।'
            : 'Our serial booking hours are from 7:00 AM to 9:00 PM. Please try again starting at 7:00 AM. Thank you.'
      })
      return
    }

    setShowPopupBooking(true)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'service') {
      const isNew =
        value.includes('নতুন সমস্যা') ||
        value.includes('ব্যথা কমছে না') ||
        value.includes('new dental issue') ||
        value.includes('Pain persists')
      const selectedType = isNew ? 'new' : 'old'

      if (formData.appointment_date && formData.appointment_time) {
        const slotKey = `${formData.appointment_date}|${formData.appointment_time}`
        const slotData = bookedSlotsCount[slotKey]

        if (slotData) {
          if (slotData.total >= 2) {
            setCustomAlert({
              show: true,
              message:
                lang === 'bn'
                  ? 'দুঃখিত, এই স্লটে ইতোমধ্যে একজন রোগী বুক করেছেন। দয়া করে অন্য একটি সময় বেছে নিন'
                  : 'Sorry, this slot is already booked. Please choose another time.'
            })
            return
          }
          if (selectedType === 'new' && slotData.new >= 1) {
            setCustomAlert({
              show: true,
              message:
                lang === 'bn'
                  ? 'দুঃখিত, এই স্লটে ইতোমধ্যে একজন রোগী বুক করেছেন। দয়া করে অন্য একটি সময় বেছে নিন'
                  : 'Sorry, this slot is already booked. Please choose another time.'
            })
            return
          }
          if (selectedType === 'old' && slotData.old >= 1) {
            setCustomAlert({
              show: true,
              message:
                lang === 'bn'
                  ? 'দুঃখিত, এই স্লটে ইতোমধ্যে একজন রোগী বুক করেছেন। দয়া করে অন্য একটি সময় বেছে নিন'
                  : 'Sorry, this slot is already booked. Please choose another time.'
            })
            return
          }
        }
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isFriday) {
      setCustomAlert({
        show: true,
        message: lang === 'bn' ? fridayNoticeBn : fridayNoticeEn
      })
      setShowPopupBooking(false)
      return
    }

    if (chamberNotice.isClosed) {
      setShowChamberClosedModal(true)
      setShowPopupBooking(false)
      return
    }

    const now = new Date()
    const bdTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }))
    const currentHour = bdTime.getHours()
    if (currentHour < 7 || currentHour >= 21) {
      setCustomAlert({
        show: true,
        message:
          lang === 'bn'
            ? 'আমাদের সিরিয়াল নেয়ার সময় -সকাল ৭ টা থেকে রাত ৯ টা পর্যন্ত। অনুগ্রহপূর্বক সকাল ৭ টা থেকে আবার চেষ্টা করবেন। ধন্যবাদ।'
            : 'Our serial booking hours are from 7:00 AM to 9:00 PM. Please try again starting at 7:00 AM. Thank you.'
      })
      setShowPopupBooking(false)
      return
    }

    if (
      !formData.patient_name ||
      !formData.phone ||
      !formData.service ||
      !formData.appointment_date ||
      !formData.appointment_time
    ) {
      setCustomAlert({
        show: true,
        message: lang === 'bn' ? 'দয়া করে সব ফিল্ড সঠিকভাবে পূরণ করুন।' : 'Please fill in all required fields.'
      })
      return
    }

    if (formData.phone.length !== 11) {
      setCustomAlert({
        show: true,
        message: lang === 'bn' ? 'মোবাইল নম্বর অবশ্যই ১১ ডিজিটের হতে হবে।' : 'Mobile number must be exactly 11 digits.'
      })
      return
    }

    const slotKey = `${formData.appointment_date}|${formData.appointment_time}`
    const slotData = bookedSlotsCount[slotKey] || { total: 0, new: 0, old: 0 }

    const isNewPatient =
      formData.service.includes('নতুন সমস্যা') ||
      formData.service.includes('ব্যথা কমছে না') ||
      formData.service.includes('new dental issue') ||
      formData.service.includes('Pain persists')
    const targetType = isNewPatient ? 'new' : 'old'

    if (
      slotData.total >= 2 ||
      (targetType === 'new' && slotData.new >= 1) ||
      (targetType === 'old' && slotData.old >= 1)
    ) {
      setCustomAlert({
        show: true,
        message:
          lang === 'bn'
            ? 'দুঃখিত, এই স্লটে ইতোমধ্যে একজন রোগী বুক করেছেন। দয়া করে অন্য একটি সময় বেছে নিন'
            : 'Sorry, this slot is already booked. Please choose another time.'
      })
      return
    }

    setLoading(true)

    try {
      const patientTypeVal = isNewPatient ? 'নতুন রোগী' : 'পুরাতন রোগী'
      const parsedAge = isNaN(formData.age) ? formData.age : formData.age ? parseInt(formData.age, 10) : null

      const { error } = await supabase.from('appointments').insert([
        {
          patient_name: formData.patient_name.trim(),
          age: parsedAge,
          patient_phone: formData.phone.trim(),
          service: formData.service,
          appointment_date: formData.appointment_date,
          appointment_time: formData.appointment_time,
          patient_type: targetType
        }
      ])

      if (error) {
        setCustomAlert({ show: true, message: 'Database Error: ' + error.message })
        setLoading(false)
        return
      }

      const payload = {
        date: formData.appointment_date,
        timeSlot: formData.appointment_time,
        patientType: patientTypeVal,
        patientName: formData.patient_name.trim(),
        patientPhone: formData.phone.trim()
      }

      try {
        await fetch('/api/appointment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
      } catch (sheetErr) {
        console.error('Google Sheet Sync Error:', sheetErr)
      }

      await fetchBookingsCount()

      setShowSuccessModal(true)
      setShowPopupBooking(false)

      setFormData({
        patient_name: '',
        age: '',
        phone: '',
        service: '',
        appointment_date: '',
        appointment_time: ''
      })
    } catch (err) {
      setCustomAlert({ show: true, message: 'Error: ' + (err.message || err) })
    } finally {
      setLoading(false)
    }
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()

    if (!reviewForm.patient_name || !reviewForm.review_text) {
      setCustomAlert({
        show: true,
        message: lang === 'bn' ? 'দয়া করে নাম এবং রিভিউ এর বিবরণ লিখুন।' : 'Please enter your name and review text.'
      })
      return
    }

    setReviewSubmitting(true)

    try {
      const { error } = await supabase.from('patient_reviews').insert([
        {
          patient_name: reviewForm.patient_name.trim(),
          location: reviewForm.location.trim() || (lang === 'bn' ? 'বাংলাদেশ' : 'Bangladesh'),
          review_text: reviewForm.review_text.trim(),
          rating: parseInt(reviewForm.rating, 10)
        }
      ])

      if (error) {
        setCustomAlert({ show: true, message: 'Review Error: ' + error.message })
      } else {
        setCustomAlert({
          show: true,
          message:
            lang === 'bn'
              ? 'আপনার মূল্যবান মতামতের জন্য ধন্যবাদ! রিভিউটি সফলভাবে জমা হয়েছে।'
              : 'Thank you for your valuable feedback! Your review has been submitted successfully.'
        })
        setShowReviewModal(false)
        setReviewForm({ patient_name: '', location: '', review_text: '', rating: 5 })
        fetchReviews()
      }
    } catch (err) {
      setCustomAlert({ show: true, message: 'Error: ' + (err.message || err) })
    } finally {
      setReviewSubmitting(false)
    }
  }

  const tipsList = [
    {
      id: 'tips-01',
      titleBn: 'প্রতিদিন যা করতে হবেঃ',
      titleEn: 'What to Do Every Day:',
      textBn:
        'দাঁত নষ্ট হবার প্রধান কারণ হলো কিছু জীবাণু যা আমাদের দাঁতের ফাঁফে ও জিহ্বার উপরে আটকে থাকা খাবারগুলোতে এসে জড়ো হয়। এসব জীবাণুকে সরানোর জন্য খাবারের ১০ মিনিট পরে ভালো টুথপেস্ট ও টুথব্রাশের মাধ্যমে ব্রাশ করে ফেলতে হবে। ব্রাশ করার জন্য ৩ মিনিট সময়ই যথেষ্ঠ। দাঁত ব্রাশ করার পরে জিহ্বার উপরে টাং ক্লিনার(tongue cleaner)বা সেই ব্রাশ টা দিয়েই একটু ঘষে পরিষ্কার করে নিবেন। বিশেষ করে রাতের বেলা ঘুমানোর আগে ব্রাশ করা অত্যন্ত জরুরী কারণ দাঁত নষ্টের জীবাণুরা আমাদের ঘুমের ভেতরেই বেশি দাঁত নষ্ট করার সুযোগ পায়। মনে রাখবেন খাবারের আগে করার চেয়ে খাবারের পরে ব্রাশ করার প্রয়োজনীয়তা সবচেয়ে বেশি। ব্রাশ করা পরে ফ্লস (দাঁত পরিষ্কারের স্পেশাল সুতা)-এর সাহায্যে প্রতি দাঁতের ফাঁকে একবার করে পরিষ্কার করে নিবেন। ব্রাশের পরেও যেসব খাবারের অংশ দাঁতের ফাঁক থেকে বের হয়না, সেগুলো ফ্লসের মাধ্যমে সহজেই বেরিয়ে আসবে। যাদের দাঁতের মাঝের ফাঁকার পরিমাণ বেশি তারা ফ্লসের পরিবর্তে ইন্টারডেন্টাল ব্রাশ ব্যবহার করতে পারবেন। আপনার প্রতিদিনের দাঁতের যত্নের জন্য এতটুকু কাজই যথেষ্ট। এছাড়া মুখের দুর্গন্ধের জন্য প্রয়োজনে ডাক্তারের পরামর্শ অনুযায়ী মাউথওয়াশ দিয়ে কুলি করে নিতে পারেন।',
      textEn:
        'The main cause of tooth decay is certain bacteria that gather on food particles trapped between teeth and on the tongue. To remove these bacteria, brush with a good toothpaste and toothbrush 10 minutes after meals. Brushing for 3 minutes is sufficient. After brushing your teeth, gently clean the top of your tongue with a tongue cleaner or with that same brush. Brushing before going to sleep at night is especially important because decay-causing bacteria get a greater opportunity to damage teeth while we sleep. Remember that brushing after meals is far more important than brushing before meals. After brushing, clean between every tooth once using dental floss (special thread for cleaning teeth). Food particles between teeth that do not come out with brushing alone will easily come out with floss. Those who have wider gaps between their teeth can use an interdental brush instead of floss. This much is enough for your daily dental care. In addition, if needed for bad breath, you may rinse with mouthwash as advised by a doctor.'
    },
    {
      id: 'tips-02',
      titleBn: 'প্রতি ৬ মাস পরপর যা করতে হবেঃ',
      titleEn: 'What to Do Every 6 Months:',
      textBn:
        'আমাদের মুখে জমে থাকা খাবারের কণার সাথে জীবাণু ও লালার বিভিন্ন উপাদান মিলিত হয়ে ডেন্টাল প্লাক নামক একটা নরম ময়লার স্তর দাঁতের উপরে প্রতিনিয়ত জমা হয়। ব্রাশ করার পরে এগুলোর সিংহভাগ চলে গেলেওকিছু কিছু মাড়ি ও দাঁতের ফাঁকে জমে থাকে। এগুলো মাসের পর মাস জমতে জমতে শক্ত পাথরের মত বাদামি কালো একটা স্তরে পরিণত হয়। এটাকে ক্যালকুলাস বলে। ক্যালকুলাস দীর্ঘদিন জমে থাকলে এটা মাড়ির দীর্ঘস্থায়ী রোগ জিঞ্জিভাইটিস ও পেরিওডন্টাইটিসে রূপ নেয়। মাড়ি ফুলে যাওয়া বা ব্রাশের সময় রক্ত আসা বা মুখের অতিরিক্ত দুর্গন্ধ বা দাঁত নড়তে থাকা এগুলো সেসব রোগের লক্ষণ। প্রতি ৬ মাস পরপর ডেন্টাল চেম্বারে এসে স্ক্যালিং ও পলিশিং এর মাধ্যমে এসব ক্যালকুলাস পরিষ্কার করালে মাড়ির এরকম দীর্ঘস্থায়ী রোগ থেকে রক্ষা পাওয়া যায়। স্ক্যালিং ও পলিশিং করালে ক্যালকুলাস ছাড়াও পানির আয়রনের দাগ ,পানের দাগ ও অন্যান্য কারণে দাঁতের কালার নষ্ট হলে সেসব ও পরিষ্কার হয়ে দাঁত ঝকঝকে হয়ে উঠে। স্ক্যালিং এর সাথে সাথে আপনার দাঁতের নতুন কোন সমস্যা হচ্ছে কিনা তা চেকাপ করিয়ে ডাক্তারের কাছ থেকে জেনে নিবেন।',
      textEn:
        'Bacteria and saliva components combine with food particles in the mouth to form a soft layer of buildup on teeth called dental plaque. Even though most of it is removed after brushing, some remains along the gums and between teeth. Over months of accumulation, it turns into a hard, stone-like brownish-black layer called calculus. If calculus stays deposited for a long time, it develops into chronic gum diseases such as gingivitis and periodontitis. Swollen gums, bleeding while brushing, severe bad breath, or loose teeth are symptoms of these conditions. Coming to a dental chamber every 6 months to clean this calculus through scaling and polishing protects against such chronic gum diseases. Along with calculus, scaling and polishing also remove iron stains from water, betel leaf stains, and discoloration from other causes, leaving teeth clean and bright. Have your dentist check at the same time whether any new dental problem is developing.'
    },
    {
      id: 'tips-03',
      titleBn: 'বাচ্চাদের জন্য যা করনীয়ঃ',
      titleEn: 'What to Do for Children:',
      textBn:
        'সাধারণত বাচ্চাদের ছয় মাস বয়স থেকে প্রাথমিক দাঁত গজানো শুরু হয়। বাচ্চার বয়স দুই বছরের ভেতরে বাচ্চাদের মুখে ২০টি দাঁত গজায়। এগুলোকে দুধদাঁত বলে। ডাক্তারি ভাষায় বলে "ডেসিডুয়াস টুথ"। বয়স ৬ বছর থেকে দুধদাঁত গুলো পড়ে স্থায়ী দাঁত উঠা শুরু হয়। বয়স ১৪ বছর পর্যন্ত ধীরে ধীরে এসব দুধ দাঁত পড়ে গিয়ে সেই জায়গায় নতুন ২০টা স্থায়ী দাঁত তৈরি হয়। আগের ২০টি দুধদাঁতের পরে উপরে নিচের পাটিতে আরো ১২ টি মোলার দাঁত(মাড়ির দাঁত যাকে বলে) মিলে মোট ৩২ টা দাঁত হয়ে থাকে। তবে শেষ ১২টি দাঁত একবারই উঠে এবং সারাজীবন থাকে। দুধদাঁত ওঠার পরপরই ডাক্তারের মাধ্যমে ফ্লুরাইড ভার্নিশ করা হলে বাচ্চাদের দাঁতে তুলনামূলক গর্ত কম হয়। যেসব বাচ্চাকে মায়ের দুধের বদলে সেরেলাক জাতীয় ফিডিং বেশি করা হয় তাদের দাঁতে দ্রুত গর্ত হতে পারে। বাচ্চাদের দুধদাঁতগুলো ক্ষয় থেকে রক্ষা করার জন্য তাদের ছোটবেলা থেকেই ব্রাশ করানোর অভ্যাস করতে হবে। অতিমিষ্টি, আঠালো খাবার, কোক-পেপসি জাতীয় সফট ড্রিংকস এগুলোর অভ্যাস করানো যাবেনা। এগুলোর বদলে ফলমূল,পুষ্টিকর সবজি, মাছ,মাংস,ডিম,ডাল, কলিজা ইত্যাদির অভ্যাস করতে হবে। একদম ছোট বাচ্চাদের ক্ষেত্রে বেবি টুথপেষ্ট সামান্য পরিমাণে নিয়ে ফিঙ্গার ব্রাশের সাহায্যে মা/বাবা ব্রাশ করিয়ে দিবেন। বাচ্চাদের দাঁতে গর্ত দেখা গেলেই বা দাঁত নড়তে থাকলে সাথে সাথে ডাক্তারের সাথে যোগাযোগ করবেন। ডাক্তার বাচ্চার দাঁতের অবস্থার উপর ভিত্তি করে চিকিৎসা সাজেস্ট করবেন অথবা প্রয়োজনীয় পরামর্শ দিয়ে দিবেন। অনুমান নির্ভর করে কোন ব্যথার ওষুধ বা অ্যান্টিবায়োটিক খাওয়াবেন না।',
      textEn:
        'Generally, primary teeth begin erupting in children around six months of age. Within two years of age, a child grows 20 teeth, known as milk teeth or, medically, "deciduous teeth." Starting around age 6, milk teeth shed and permanent teeth begin to erupt. Gradually up to age 14, these 20 milk teeth are replaced by 20 permanent teeth. Along with 12 molar teeth across the upper and lower jaws after those initial teeth, there are 32 teeth in total—and those last 12 molars erupt only once and stay for life. Applying fluoride varnish through a dentist soon after milk teeth erupt helps reduce cavities. Children fed Cerelac-type foods frequently instead of breast milk can develop cavities quickly. To protect milk teeth from decay, build a brushing habit from early childhood. Do not accustom children to overly sweet or sticky foods and soft drinks like Coke or Pepsi; instead, encourage fruits, nutritious vegetables, fish, meat, eggs, lentils, and liver. For very young children, parents should brush their teeth using a tiny amount of baby toothpaste with a finger brush. Contact a dentist right away if you notice a cavity or a loose tooth in a child. The dentist will recommend treatment or advice based on the tooth’s condition—do not give painkillers or antibiotics based on guesswork.'
    },
    {
      id: 'tips-04',
      titleBn: 'কোন খাবারে দাঁতে গর্ত হয়?',
      titleEn: 'Which Foods Cause Cavities?',
      textBn:
        'দাঁত নষ্টকারী জীবাণুরা শুধুমাত্র কিছু শর্করা জাতীয় খাবারের প্রতি আকৃষ্ট হয়। শর্করা জাতীয় খাবার মিষ্টি হতেও পারে অথবা নাও হতে পারে। শর্করা জাতীয় খাবার লালার সাথে মিশ্রিত হলে আঠালো হয়ে সহজেই দাঁতের সাথে লেগে যায়। ভাত, মুড়ি, চিড়া, আটা-ময়দা বা চালের রুটি, বিস্কিট, চিপস ইত্যাদি এরকম শর্করা জাতীয় খাবারের ভেতরে পড়ে। এই খাবারগুলা দাঁতে গর্ত সৃষ্টি করতে পারে। চুষে খাবার ক্যান্ডি চকোলেট বা চুইংগাম গর্ত সৃষ্টির অন্যতম কারণ হলেও কেবল চকলেট খেলে দাঁতে গর্ত হবে এমন ধারণা সঠিক নয়। তবে বিশুদ্ধ ডার্ক চকোলেট(৭০% এর বেশি কোকো সমৃদ্ধ) দাঁতের জন্য ক্ষতিকর নয়। কোকাকোলা,পেপসি,ফ্যান্টা এরকম কোমল পানীয় গুলোতে প্রচুর পরিমাণ চিনি মিক্স করা থাকে এবং এগুলো এসিডিক হয়ে থাকে। তাই এগুলাও দাঁতের ক্ষয় সৃষ্টিতে প্রচুর ভূমিকা রাখে। অতিরিক্ত বা ঘন ঘন মিষ্টি ফল ও ফলের রস খেলে দাঁতে গর্ত হতে পারে। অতিরিক্ত টক জাতীয় খাবারের কারণেও দাঁতে গর্ত হতে পারে। মিষ্টি দই, টমেটো কেচাপ, আচার ইত্যাদি দাঁতের গর্ত সৃষ্টিতে ভূমিকা রাখে। তবে প্রোটিন জাতীয় খাবার যেমন মাছ,মাংস,ডিম, ঘি,দুধ,টকদই,পনির,মাখন ইত্যাদি এবং তেল ও চর্বি জাতীয় খাবার থেকে দাঁতে গর্ত হয়না। এগুলো অনেক ক্ষেত্রে দাঁতের উপকারে আসে ও দাঁতকে ক্ষতিকর জীবাণু থেকে রক্ষা করে। যেমন নারকেল ও নারকেল তেল মাড়ির স্বাস্থ্য ভালো রাখে। কিন্তু শরীরের অন্যান্য সমস্যার ক্ষেত্রে যেমন ডায়াবেটিস, হৃদরোগ, হাইপারটেনশন, কিডনির রোগ বা এলার্জি- ইত্যাদির জন্য ক্ষতিকর হতে পারে বিধায় ডাক্তারের পরামর্শ অনুযায়ী খাবার নিয়ন্ত্রণ করা উচিত। কোন প্রকার শাক-সবজির কারণে দাঁতে গর্ত হয়না। এগুলা নিশ্চিন্তে খেতে পারবেন।',
      textEn:
        'Decay-causing bacteria are drawn specifically to certain carbohydrate foods. Carbohydrates may or may not taste sweet. When mixed with saliva, carbohydrate foods can become sticky and cling easily to teeth. Rice, puffed rice (muri), flattened rice (chira), wheat/flour or rice rotis, biscuits, and chips fall into this category and can cause cavities. Although hard candies, chocolates, or chewing gum are major contributors to cavities, the belief that eating chocolate alone always causes cavities is not accurate; pure dark chocolate (over 70% cocoa) is not harmful to teeth. Soft drinks like Coca-Cola, Pepsi, and Fanta contain large amounts of added sugar and are acidic, so they play a major role in tooth erosion. Eating very sweet fruits or fruit juices excessively or frequently can cause cavities, as can overly sour foods. Sweetened yogurt, tomato ketchup, and pickles also contribute to cavities. By contrast, protein-rich foods such as fish, meat, eggs, ghee, milk, plain yogurt, cheese, and butter, as well as oils and fats, do not cause cavities—and in many cases benefit teeth and protect them from harmful bacteria, just as coconut and coconut oil support gum health. However, because certain foods can affect other health conditions like diabetes, heart disease, hypertension, kidney disease, or allergies, diet should be regulated according to a doctor’s advice. Leafy and other vegetables do not cause cavities and can be eaten with peace of mind.'
    },
    {
      id: 'tips-05',
      titleBn: 'সতর্ক হবার লক্ষণঃ',
      titleEn: 'Warning Signs to Watch For:',
      textBn: [
        '১) ব্রাশ করার সময় থুথুর সাথে রক্ত দেখা গেলে সতর্ক হতে হবে। এটি মাড়ির রোগের প্রাথমিক লক্ষণ।',
        '২) কোন প্রকার ব্যথা ছাড়া বা খাবার চিবানোর সময় হালকা ব্যথা সহ দাঁত নড়তে থাকলে সতর্ক হতে হবে। এটি মাড়ির গভীরের ইনফেকশন এর লক্ষণ',
        '৩) মুখে কোন সাদা বা লাল বা কালচে রঙের ঘা দীর্ঘদিন ধরে যদি থাকে তাহলে সতর্ক হতে হবে। এগুলা অনেক সময় ক্যান্সারের রূপ নিতে পারে।',
        '৪) চোয়ালে ব্যথা ছাড়া হঠাৎ কোন ফুলা দেখা গেলে বা আগের কোন ছোট ফুলা ধীরে ধীরে বড় হতে দেখলে সতর্ক হতে হবে। এগুলা সিস্ট বা টিউমারে রূপান্তরিত হতে পারে।',
        '৫) পান-জর্দা-সুপারী বা সিগারেট খাওয়া মানুষের মুখে কোন অস্বাভাবিক পরিবর্তন দেখা গেলে (যেমন জ্বালাপোড়া/ ঘা/ মুখ খুলতে ও ঢোঁক গিলতে ব্যথা) সতর্ক হতে হবে। এগুলা ক্যান্সারে রূপ নেয়।',
        '৬) বাচ্চাদের দুধদাঁত ১ বা দেড় বছরের ভেতরে একটাও না উঠলে সতর্ক হতে হবে। এক্ষেত্রে কোন হরমোনাল বা জেনেটিক রোগের সম্ভাবনা থাকতে পারে।',
        '৭) হা করার সময় কানের পাশে ব্যাথা অনুভূত হলে বা প্রয়োজনীয় পরিমাণ মুখ খুলতে না পারলে সতর্ক হতে হবে ও ডাক্তারের পরামর্শ নিতে হবে।',
        '৮) হঠাৎ কোন দাঁতের রং পরিবর্তিত হয়ে গেলে (লালচে/গোলাপী/বাদামী) সতর্ক হতে হবে ও ডাক্তারের সাথে যোগাযোগ করতে হবে।',
        '৯) মুখ পরিষ্কার রাখার পরও মুখে বেশি দুর্গন্ধ হলে ও ঘন ঘন মুখ শুকিয়ে গেলে সতর্ক হতে হবে।',
        '১০) ঘুমের ভিতরে দাঁতে দাঁতে ঘষাঘষি করার স্বভাব থাকলে বা হঠাৎ দাঁতে কিড়মিড় করার অভ্যাস থাকলে ডাক্তারের সাথে যোগাযোগ করতে হবে।',
        '১১) দাঁতের মাঝখানের ফাঁক বাড়তে থাকলে ও সামনের দিকের উপর ও নিচের পাটির দাঁত উঁচু হয়ে গেলে সতর্ক হতে হবে। এগুলো দীর্ঘস্থায়ী পেরিওডন্টাইটিসের লক্ষণ।',
        '১২) হঠাৎ মুখের একপাশের ত্বকে অবশ অনুভূতি লাগলে। চোখ বন্ধ করতে না পারলে, চোখ থেকে একনাগাড়ে পানি পড়তে থাকলে,গালের একপাশে বাতাস ভরে ফুলাতে না পারলে ডাক্তারের সাথে যোগাযোগ করবেন। এগুলো ভাইরাল ইনফেকশনের লক্ষণ।',
        '১৩) দাঁত ফেলার এক ঘন্টা পরও যদি মুখ থেকে বেশি পরিমাণ রক্ত আসতে থাকে তাহলে সতর্ক হতে হবে ডাক্তারকে জানাতে হবে।',
        'উপরের এসব ছাড়াও মুখে যেকোন অস্বাভাবিক পরিবর্তন দেখা গেলে দ্রুত ডেন্টাল সার্জনের সাথে যোগাযোগ করবেন।'
      ].join('\n'),
      textEn: [
        '1) Be alert if you see blood with saliva while brushing; it is an early sign of gum disease.',
        '2) Be alert if a tooth becomes loose without pain or with mild pain while chewing; this indicates a deeper gum infection.',
        '3) Be alert if a white, red, or dark sore in the mouth lasts for a long time, as it can sometimes develop into cancer.',
        '4) Be alert if a sudden painless swelling appears on the jaw or a small swelling gradually grows larger, as it may turn into a cyst or tumor.',
        '5) If someone who uses betel leaf, jorda, betel nut, or cigarettes notices abnormal changes in the mouth (such as burning, sores, or pain when opening the mouth or swallowing), take precautions, as these can progress to cancer.',
        '6) If not a single milk tooth erupts in a child within 1 to 1.5 years, be alert to possible hormonal or genetic conditions.',
        '7) If you feel pain near the ear when yawning or cannot open your mouth adequately, take care and consult a doctor.',
        '8) If a tooth suddenly changes color (reddish, pinkish, or brownish), be alert and contact a dentist.',
        '9) If bad breath persists despite keeping the mouth clean and dry mouth occurs frequently, pay attention.',
        '10) Contact a doctor if you grind your teeth during sleep or suddenly clench/gnash your teeth.',
        '11) Be alert if gaps between teeth widen and upper or lower front teeth protrude; these are signs of chronic periodontitis.',
        '12) Contact a doctor if you suddenly feel numbness on one side of the face, cannot close your eye, have continuous tearing from the eye, or cannot puff out air on one cheek; these can be signs of a viral infection.',
        '13) If heavy bleeding continues from the mouth even one hour after a tooth extraction, be alert and inform the doctor.',
        'Beyond these signs, contact a dental surgeon promptly if you notice any unusual change in the mouth.'
      ].join('\n')
    },
    {
      id: 'tips-06',
      titleBn: 'দাঁত নিয়ে কুসংস্কারঃ',
      titleEn: 'Myths About Teeth:',
      textBn: [
        '১) দাঁতের পোকা বলতে কিছু নেই। দাঁতে কখনো পোকা হয় না। এটা একটা প্রচলিত ভুল ধারণা। দাঁতে গর্ত হওয়ার জন্য দায়ী কয়েক ধরনের ব্যাকটেরিয়া। এই জীবাণুগুলো এত ছোট যে খালি চোখে দেখা অসম্ভব। এরা এদের শরীর থেকে এসিড বের করে যার কারনে দাঁত ক্ষয়ে গিয়ে গর্ত সৃষ্টি হয়।',
        '২) দাঁত ফেললে চোখে ও ব্রেনে সমস্যা হয় না। এটিও দাঁত সম্পর্কে একটি ভুল ধারণা। বরং নষ্ট দাঁত মুখে রেখে দেয়ার কারণে ইনফেকশন ছড়িয়ে পড়লে সেটির গাল,চোখ,গলা এবং আশেপাশের অঙ্গে ছড়িয়ে পড়তে পারে।',
        '৩) ডায়াবেটিস থাকলেও দাঁতের কাজ করা যায়। ডায়াবেটিস ওষুধ বা ইনসুলিনের মাধ্যমে নিয়ন্ত্রণে রাখলে দাঁতের চিকিৎসা কোনরকম ঝামেলা ছাড়াই সম্পন্ন করা যায়। দীর্ঘস্থায়ী অনিয়ন্ত্রিত ডায়াবেটিস থাকলে সেটি মুখের রোগ বাড়িয়ে দেয় ও কোন সার্জিক্যাল কাজ হলে শুকিয়ে যেতে দেরি হয়। এই কারণে ডায়াবেটিস রোগীদের ঘন ঘন দাঁতের চেকআপ করানো দরকার এবং প্রয়োজনীয় চিকিৎসা সম্পন্ন করা দরকার।',
        '৪) স্ক্যালিং করালে দাঁত ফাঁক হয়ে যায়না, নড়ে যায়না বা পাতলা হয়ে যায়না। দাঁতের গোড়ায় জমা ক্যালকুলাস গুলো স্কেলিং এর মাধ্যমে পরিষ্কার করলে দাঁত ও মাড়ির স্বাস্থ্য খুব ভালো থাকে। দীর্ঘদিন তাদের দাঁতে ক্যালকুলাস(পাথরের মত স্তর) জমেছিল তারা স্কেলিং করানোর পরে মুখ হালকা লাগে। এটিকে তারা ভুলবশত ফাঁক হয়ে গিয়েছে মনে করে। এটি সম্পূর্ণ ভুল ধারণা। মাড়ির স্বাস্থ্য ভালো রাখতে ছয় মাস পরপর স্ক্যালিং ও পলিশিং করাবেন।',
        '৫) দাঁতের চিকিৎসা নেওয়ার আগে দাঁতের ডাক্তারকে আপনার হৃদরোগ,ডায়াবেটিস,হাঁপানি,কিডনি রোগ,এলার্জি, হরমোনাল রোগ,লিভারের রোগ,ব্রেনের রোগ, কোন ভাইরাল রোগ(হেপাটাইটিস/ HIV), প্রেগন্যান্সির অবস্থা-ইত্যাদি খুলে বলতে হবে এবং এই সংক্রান্ত কোনো ওষুধ চললে সেটিও জানাতে হবে।'
      ].join('\n'),
      textEn: [
        '1) There is no such thing as a "tooth worm"; cavities never happen because of worms. Cavities are caused by certain types of bacteria too tiny to see with the naked eye, which release acid that erodes the tooth and creates a cavity.',
        '2) Extracting a tooth does not cause problems in the eyes or brain; that is a misconception. In fact, leaving a decayed tooth untreated can allow infection to spread to the cheek, eye, throat, and nearby tissues.',
        '3) Dental procedures can be done even if you have diabetes. When diabetes is kept under control with medication or insulin, dental treatment can be completed smoothly. Long-standing uncontrolled diabetes worsens oral conditions and delays healing after surgical procedures, so people with diabetes need regular dental checkups and timely care.',
        '4) Scaling does not create gaps between teeth, loosen them, or make them thin. Cleaning calculus deposited around the gumline through scaling keeps teeth and gums healthy. People who had heavy calculus buildup for a long time feel a lighter sensation in their mouth after scaling and mistakenly think gaps have formed—which is completely false. Get scaling and polishing every six months to maintain gum health.',
        '5) Before receiving dental treatment, openly inform your dentist about heart disease, diabetes, asthma, kidney disease, allergies, hormonal disorders, liver disease, brain conditions, any viral infections (hepatitis/HIV), or pregnancy status, and also let them know if you are taking any related medications.'
      ].join('\n')
    }
  ]

  const featureBoxes =
    lang === 'bn'
      ? [
          {
            title: 'অভিজ্ঞ কনসাল্টেনসি ও নিঁখুত রোগ নির্ণয়',
            description:
              'দীর্ঘ অভিজ্ঞতা সম্পন্ন চিকিৎসক তাঁর নিপুণ দক্ষতার সাহায্যে সহজেই আপনার রোগ শনাক্ত করবে এবং প্রয়োজনীয় চিকিৎসা ব্যবস্থা সম্পর্কে বুঝিয়ে দিবে। এছাড়া আমাদের চেম্বারে নিজস্ব ডিজিটাল ডেন্টাল এক্স-রে (RVG) এর মাধ্যমে তাৎক্ষণিক আপনার দাঁতের রোগ নির্ণয় করা যায়, যা আপনার চিকিৎসার দ্রুততার জন্য খুবই উপযোগী।',
            bgImage: '/why-01.jpeg',
            stepClass: 'md:mr-24 lg:mr-36'
          },
          {
            title: 'অত্যাধুনিক স্টেরিলাইজেশন ও পরিচ্ছন্ন পরিবেশ',
            description:
              'চিকিৎসার সার্জিক্যাল জিনিসপত্র স্টেরিলাইজেশন বা জীবাণুমুক্তকরণ ডেন্টাল চিকিৎসার জন্য সবচেয়ে গুরুত্বপূর্ণ বিষয়। আমাদের চেম্বারে সর্বোচ্চ মানের আধুনিক অটোক্ল্যাভ মেশিন, ক্যামিকেল স্টেরিলাইজেশন, ভ্যাকুয়াম প্যাকেজিং ও আল্ট্রাভায়োলেট মেন্টেইন্যান্স এর মাধ্যমে চার ধাপে চিকিৎসার সরঞ্জামাদি ১০০% জীবাণুমুক্ত করা হয়। এছাড়া চেম্বারে সর্বোচ্চ পরিচ্ছন্ন ও আরামদায়ক পরিবেশে আপনার চিকিৎসা সম্পন্ন করা হবে।',
            bgImage: '/why-02.jpeg',
            stepClass: 'md:mx-12 lg:mx-20'
          },
          {
            title: 'সম্পূর্ণ ডিজিটালাইজেশন',
            description:
              'আমাদের ওয়েবসাইটের মাধ্যমে আপনি সরাসরি এপয়েন্টমেন্ট বুক করতে পারবেন। আপনার প্রেসক্রিপশন,এক্সরে এবং পেমেন্ট হিস্ট্রি যেকোনো সময় ডাউনলোড করে নিতে পারবেন। আপনার প্রতিটা ট্রিটমেন্ট এর হিস্ট্রি আমাদের ক্লাউড স্টোরেজে সবসময়ের জন্য সংরক্ষিত থাকবে। এছাড়া প্রতিবারের পেমেন্ট সহ গুরুত্বপূর্ণ সব নোটিফিকেশন এসএমএস-এর মাধ্যমে তাৎক্ষণিক জানিয়ে দেওয়া হবে।',
            bgImage: '/why-03.jpeg',
            stepClass: 'md:ml-24 lg:ml-36'
          }
        ]
      : [
          {
            title: 'Experienced Consultancy & Accurate Diagnosis',
            description:
              'An experienced dentist will easily identify your condition with skilled expertise and explain the necessary treatment plan. In addition, our in-house digital dental X-ray (RVG) allows immediate diagnosis of dental issues, which is highly helpful for faster treatment.',
            bgImage: '/why-01.jpeg',
            stepClass: 'md:mr-24 lg:mr-36'
          },
          {
            title: 'Advanced Sterilization & Clean Environment',
            description:
              'Sterilizing or disinfecting surgical instruments is vital in dental care. At our chamber, instruments undergo 100% four-stage sterilization using a high-grade modern autoclave machine, chemical sterilization, vacuum packaging, and ultraviolet maintenance, ensuring treatment in a clean and comfortable environment.',
            bgImage: '/why-02.jpeg',
            stepClass: 'md:mx-12 lg:mx-20'
          },
          {
            title: 'Complete Digitalization',
            description:
              'You can book appointments directly through our website and download your prescriptions, X-rays, and payment history anytime. Every treatment record stays securely saved in our cloud storage, and important notifications including each payment are sent promptly via SMS.',
            bgImage: '/why-03.jpeg',
            stepClass: 'md:ml-24 lg:ml-36'
          }
        ]

  // ৮টি ভিডিও বক্সের তালিকা
  const videoList =
    lang === 'bn'
      ? [
          {
            title: 'রুট ক্যানাল ট্রিটমেন্ট-এর পদ্ধতি সম্পর্কে জানুন',
            summary: 'ক্ষতিগ্রস্ত বা সংক্রমিত দাঁতের পাল্প পরিষ্কার ও সুরক্ষিত করার ধাপগুলো সহজে বুঝে নিন।',
            videoUrl: ''
          },
          {
            title: 'দাঁত প্রতিস্থাপনের বিভিন্ন পদ্ধতি সম্পর্কে জানুন',
            summary: 'ডেন্টাল ইমপ্লান্ট, ব্রিজ ও রিমুভেবল প্রস্থেসিস—কোনটি কীভাবে কাজ করে তার ধারণা।',
            videoUrl: ''
          },
          {
            title: 'বিভিন্ন প্রকার ক্যাপ বা ক্রাউন সম্পর্কে জানুন',
            summary: 'মেটাল, সিরামিক, PFM ও জিরকোনিয়া ক্রাউনের পার্থক্য ও ব্যবহার সম্পর্কে জানুন।',
            videoUrl: ''
          },
          {
            title: 'বিভিন্ন প্রকার ফিলিং সম্পর্কে জানুন',
            summary: 'কম্পোজিট টুথ-কালারড, গ্লাস আয়নোমার ও অন্যান্য ফিলিংয়ের সুবিধা ও যত্ন।',
            videoUrl: ''
          },
          {
            title: 'আক্কেলদাঁত সার্জিক্যালি কীভাবে তোলা হয়?',
            summary: 'ইমপ্যাক্টেড উইজডম টুথ অপসারণের প্রক্রিয়া এবং সার্জারির পর করণীয় নির্দেশনা।',
            videoUrl: ''
          },
          {
            title: 'ব্রাশ করার বিভিন্ন পদ্ধতি ও ফ্লস সম্পর্কে জানুন',
            summary: 'সঠিক ব্রাশিং টেকনিক এবং ডেন্টাল ফ্লস ব্যবহার করে দাঁতের ফাঁক পরিষ্কার রাখার নিয়ম।',
            videoUrl: ''
          },
          {
            title: 'স্ক্যালিং করার গুরুত্ব ও পদ্ধতি সম্পর্কে জানুন',
            summary: 'প্লাক ও টার্টার অপসারণ করে মাড়ির রোগ প্রতিরোধে নিয়মিত স্ক্যালিংয়ের ভূমিকা।',
            videoUrl: ''
          },
          {
            title: 'অর্থোডন্টিক চিকিৎসা পদ্ধতি সম্পর্কে জানুন',
            summary: 'আঁকাবাঁকা দাঁত ও বাইট সংশোধনে ব্রেসেস ও অন্যান্য অর্থোডন্টিক সমাধানের পরিচিতি।',
            videoUrl: ''
          }
        ]
      : [
          {
            title: 'Learn About Root Canal Treatment Procedure',
            summary: 'Understand the step-by-step process of cleaning and saving an infected or damaged tooth.',
            videoUrl: ''
          },
          {
            title: 'Learn About Different Tooth Replacement Methods',
            summary: 'An overview of dental implants, bridges, and removable prostheses.',
            videoUrl: ''
          },
          {
            title: 'Learn About Different Types of Caps or Crowns',
            summary: 'Differences and uses of metal, ceramic, PFM, and zirconia crowns.',
            videoUrl: ''
          },
          {
            title: 'Learn About Different Types of Fillings',
            summary: 'Benefits and care of tooth-colored composite, glass ionomer, and other fillings.',
            videoUrl: ''
          },
          {
            title: 'How Is a Wisdom Tooth Surgically Extracted?',
            summary: 'Procedure for impacted wisdom tooth removal and post-surgery care guidelines.',
            videoUrl: ''
          },
          {
            title: 'Learn About Brushing Techniques & Flossing',
            summary: 'Proper brushing methods and using dental floss to keep spaces between teeth clean.',
            videoUrl: ''
          },
          {
            title: 'Learn About the Importance & Procedure of Scaling',
            summary: 'Role of regular scaling in removing plaque and tartar to prevent gum disease.',
            videoUrl: ''
          },
          {
            title: 'Learn About Orthodontic Treatment Methods',
            summary: 'Introduction to braces and orthodontic solutions for misaligned teeth and bite issues.',
            videoUrl: ''
          }
        ]

  const inputClass =
    'font-body-ui w-full px-4 py-3 rounded-2xl outline-none border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] placeholder:text-[#5C5852]/70 focus:border-[#A68A64] transition-colors duration-300'

  const isOpenStatus = !isFriday && !chamberNotice.isClosed && isChamberOpenNow

  return (
    <main
      data-lang={lang}
      className="font-body-ui min-h-screen transition-colors duration-300 bg-[#F7F5F0] text-[#2C2A29] overflow-x-clip"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />

      <style jsx global>{`
        @font-face {
          font-family: 'KalpurushWeb';
          src: local('Kalpurush'), local('Kalpurush ANSI'), local('Kalpurush-Regular'),
            url('/fonts/Kalpurush.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        main[data-lang='bn'],
        main[data-lang='bn'] .font-body-ui {
          font-family: 'KalpurushWeb', 'Kalpurush', 'Noto Serif Bengali', sans-serif;
        }
        main[data-lang='en'],
        main[data-lang='en'] .font-body-ui {
          font-family: 'Plus Jakarta Sans', 'KalpurushWeb', 'Kalpurush', sans-serif;
        }
        main[data-lang='bn'] h1,
        main[data-lang='bn'] h2,
        main[data-lang='bn'] h3,
        main[data-lang='bn'] h4,
        main[data-lang='bn'] .font-heading {
          font-family: 'Noto Serif Bengali', serif;
        }
        main[data-lang='en'] h1,
        main[data-lang='en'] h2,
        main[data-lang='en'] h3,
        main[data-lang='en'] h4,
        main[data-lang='en'] .font-heading {
          font-family: 'Playfair Display', 'Noto Serif Bengali', serif;
        }
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 18s linear infinite;
        }
      `}</style>

      {/* টপ অ্যানাউন্সমেন্ট বার */}
      <div className="w-full bg-[#2C2A29] text-[#F7F5F0] px-2.5 sm:px-6 md:px-12 py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="overflow-hidden whitespace-nowrap flex-1 font-medium text-[#E6DFD5]">
            {lang === 'bn' ? (
              <span className="animate-marquee">
                রোগীদের সিরিয়াল নেয়ার সময়: সকাল ৭টা থেকে রাত ৯টা পর্যন্ত
                <span className="hidden sm:inline"> | </span>
                <span className="block sm:inline text-[#E6DFD5]">
                  চেম্বার খোলা: শনি - বৃহস্পতি (বিকাল ৪:৩০ টা - রাত ৯:৩০ টা)
                </span>
                <span className="hidden sm:inline">, </span>
                <span className="block sm:inline text-[#E6DFD5]">শুক্রবার বন্ধ</span>
              </span>
            ) : (
              <span className="animate-marquee">
                Appointment Booking Hours: 7:00 AM to 9:00 PM
                <span className="hidden sm:inline"> | </span>
                <span className="block sm:inline text-[#E6DFD5]">
                  Chamber Open: Sat - Thu (4:30 PM - 9:30 PM)
                </span>
                <span className="hidden sm:inline">, </span>
                <span className="block sm:inline text-[#E6DFD5]">Friday Closed</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="https://www.facebook.com/share/1ZfF826KUs/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1"
              title="Facebook"
            >
              <img src="/facebook.png" alt="FB" className="w-full h-full object-cover rounded-full" />
            </a>
            <a
              href="https://www.instagram.com/sakib.cmc?exln=MXQ0N214dDNyaTU4ZQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1"
              title="Instagram"
            >
              <img src="/instagram.png" alt="IG" className="w-full h-full object-cover rounded-full" />
            </a>
            <a
              href="https://wa.me/message/KBZOTSKH66H4P1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1"
              title="WhatsApp"
            >
              <img src="/whatsapp.png" alt="WhatsApp" className="w-full h-full object-cover rounded-full" />
            </a>
          </div>
        </div>
      </div>

      {/* ন্যাভিগেশন বার (হেডার) */}
      <header className="sticky top-0 z-50 px-2.5 sm:px-5 lg:px-6 xl:px-10 py-3 md:py-3.5 bg-[#FCFBF9]/95 backdrop-blur-md border-b border-[#E6DFD5] flex items-center justify-between gap-2 lg:gap-3 transition-colors duration-300">
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-[#F7F5F0] flex items-center justify-center overflow-hidden border border-[#A68A64]/45 shadow-xs p-0.5">
            <img
              src="/doctor_icon.png"
              alt={t[lang].title}
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="flex flex-col shrink-0">
            <span className="font-heading font-bold text-xs sm:text-sm xl:text-lg tracking-tight whitespace-nowrap text-[#2C2A29]">
              {t[lang].title}
            </span>
            <span className="text-[9px] xl:text-[10px] font-semibold text-[#A68A64] uppercase tracking-wider whitespace-nowrap">
              {t[lang].subtitle}
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 font-medium text-[11px] xl:text-xs text-[#5C5852] min-w-0">
          {navItems.map((item, idx) =>
            item.isButton ? (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (item.openAboutModal) {
                    setShowAboutModal(true)
                  } else {
                    setIsContactModalOpen(true)
                  }
                }}
                className="group inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full border border-[#E6DFD5] bg-[#F7F5F0]/80 hover:bg-[#FCFBF9] hover:border-[#A68A64] hover:text-[#2C2A29] transition-all duration-300 cursor-pointer font-medium text-[11px] xl:text-xs text-[#5C5852] whitespace-nowrap shrink-0"
              >
                <span className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-[#FCFBF9] border border-[#E6DFD5] group-hover:border-[#A68A64] flex items-center justify-center overflow-hidden p-0.5 shrink-0 transition-colors duration-300">
                  <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                </span>
                <span>{item.label}</span>
              </button>
            ) : (
              <a
                key={idx}
                href={item.href}
                className={`group inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full border transition-all duration-300 whitespace-nowrap shrink-0 ${
                  item.active
                    ? 'bg-[#2C2A29] text-[#F7F5F0] border-[#2C2A29] font-semibold'
                    : 'border-[#E6DFD5] bg-[#F7F5F0]/80 hover:bg-[#FCFBF9] hover:border-[#A68A64] hover:text-[#2C2A29]'
                }`}
              >
                <span className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-[#FCFBF9] border border-[#E6DFD5] group-hover:border-[#A68A64] flex items-center justify-center overflow-hidden p-0.5 shrink-0 transition-colors duration-300">
                  <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                </span>
                <span>{item.label}</span>
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href="tel:+8801816011701"
            className="hidden 2xl:flex items-center gap-1.5 font-semibold text-xs text-[#2C2A29] hover:text-[#A68A64] transition-colors duration-300 whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-full bg-[#F7F5F0] border border-[#E6DFD5] flex items-center justify-center text-xs">
              📞
            </span>
            <span>+880 1816 011 701</span>
          </a>

          <button
            type="button"
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="font-semibold px-2.5 xl:px-3.5 py-1.5 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:border-[#A68A64] text-[#2C2A29] text-[11px] xl:text-xs cursor-pointer transition-colors duration-300 whitespace-nowrap"
          >
            {lang === 'bn' ? 'English' : 'বাংলা'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] flex items-center justify-center text-base sm:text-lg cursor-pointer focus:outline-none"
            aria-label="Mobile Menu Toggle"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* হেডারের একদম নিচ থেকে শুরু হওয়া চেম্বার স্ট্যাটাস বার */}
      <div className="w-full bg-[#FCFBF9] border-b border-[#E6DFD5] px-2.5 sm:px-6 md:px-12 py-2 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2C2A29]">
          <span
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full shrink-0 ${
              isOpenStatus
                ? 'bg-emerald-500 animate-pulse ring-4 ring-emerald-500/20'
                : 'bg-rose-600 ring-4 ring-rose-600/20'
            }`}
          ></span>
          <span>
            {isFriday
              ? lang === 'bn'
                ? 'আজ শুক্রবার, চেম্বার সম্পূর্ণ বন্ধ রয়েছে'
                : 'Today is Friday, the chamber is completely closed'
              : chamberNotice.isClosed
              ? lang === 'bn'
                ? chamberNotice.messageBn || 'চেম্বার বর্তমানে বন্ধ রয়েছে'
                : chamberNotice.messageEn || 'Chamber is currently closed'
              : chamberStatusText}
          </span>
        </div>
      </div>

      {/* মোবাইল ড্রপডাউন মেনু (হ্যামবার্গার মেনু) */}
      {mobileMenuOpen && (
        <div className="card-3d lg:hidden fixed inset-x-0 top-[116px] sm:top-[128px] z-50 px-4 sm:px-6 py-4 space-y-2.5 bg-[#FCFBF9] border-b border-[#E6DFD5] transition-all duration-300 max-h-[75vh] overflow-y-auto">
          {navItems.map((item, idx) =>
            item.isButton ? (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (item.openAboutModal) {
                    setShowAboutModal(true)
                  } else {
                    setIsContactModalOpen(true)
                  }
                }}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[#E6DFD5] bg-[#F7F5F0]/80 hover:border-[#A68A64] font-semibold text-sm bg-transparent cursor-pointer text-[#2C2A29] transition-all duration-300"
              >
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FCFBF9] border border-[#E6DFD5] flex items-center justify-center overflow-hidden p-0.5 shrink-0">
                    <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                  </span>
                  <span>{item.label}</span>
                </span>
                <span className="text-[#A68A64] text-xs">›</span>
              </button>
            ) : (
              <a
                key={idx}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-2xl border font-semibold text-sm transition-all duration-300 ${
                  item.active
                    ? 'bg-[#2C2A29] text-[#F7F5F0] border-[#2C2A29]'
                    : 'border-[#E6DFD5] bg-[#F7F5F0]/80 hover:border-[#A68A64] text-[#2C2A29]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FCFBF9] border border-[#E6DFD5] flex items-center justify-center overflow-hidden p-0.5 shrink-0">
                    <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                  </span>
                  <span>{item.label}</span>
                </span>
                <span className={item.active ? 'text-[#E6DFD5] text-xs' : 'text-[#A68A64] text-xs'}>›</span>
              </a>
            )
          )}
        </div>
      )}

      {/* হিরো / ব্যানার সেকশন */}
      <section className="relative w-full min-h-[460px] sm:min-h-[540px] md:min-h-[620px] flex items-center overflow-hidden border-b border-[#E6DFD5] bg-[#121110]">
        <img
          src="/doctor.png"
          alt="Dr. Asir Mosaddeque Sakib"
          className="absolute inset-0 w-full h-full object-cover object-[72%_20%] sm:object-[65%_22%] md:object-right"
        />

        <div
          className="absolute inset-0 bg-gradient-to-l from-black/10 via-black/65 to-black/95 pointer-events-none"
          aria-hidden="true"
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-12 py-10 sm:py-16 md:py-24">
          <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left text-[#F7F5F0]">
            <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#E6DFD5] bg-white/10 backdrop-blur-xs px-3.5 py-1 rounded-full border border-white/20">
              {t[lang].subtitle}
            </span>

            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm">
              {t[lang].heroTitle}
            </h1>

            <p className="text-sm sm:text-base md:text-lg font-medium text-[#E6DFD5]/95 max-w-md sm:max-w-xl leading-relaxed">
              {t[lang].heroSub}
            </p>

            {/* অ্যাপয়েন্টমেন্ট বুক করুন + ঠিক নিচে অ্যাডজাস্টেবল প্রেসক্রিপশন ও এক্স-রে ডাউনলোড বাটন */}
            <div className="pt-1 sm:pt-2 flex flex-col items-start gap-2.5 sm:gap-3 w-full max-w-md">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 w-full">
                <button
                  type="button"
                  onClick={handleOpenBooking}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 bg-[#F7F5F0] text-[#2C2A29] hover:bg-[#A68A64] hover:text-white transition-all duration-300 rounded-full px-5 sm:px-7 py-2.5 sm:py-3.5 font-bold cursor-pointer text-xs sm:text-sm md:text-base shadow-md active:scale-[0.99]"
                >
                  <span>📅</span>
                  <span>{t[lang].bookingMainBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAboutModal(true)}
                  className="px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-black/45 hover:bg-black/70 text-white font-bold border border-white/25 transition-colors duration-300 text-xs sm:text-sm md:text-base backdrop-blur-xs cursor-pointer"
                >
                  {t[lang].learnMoreBtn}
                </button>
              </div>

              <a
                href="/prescriptions"
                className="group w-full sm:w-auto min-w-[230px] inline-flex items-center justify-between sm:justify-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#FCFBF9]/15 hover:bg-[#A68A64] text-[#F7F5F0] hover:text-white font-semibold border border-[#E6DFD5]/45 hover:border-[#A68A64] backdrop-blur-md transition-all duration-300 text-xs sm:text-sm shadow-sm active:scale-[0.99]"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#A68A64]/30 group-hover:bg-white/20 flex items-center justify-center text-xs transition-colors">
                    📄
                  </span>
                  <span>{t[lang].prescriptionBtn}</span>
                </span>
                <span className="text-xs opacity-80 group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* "বিস্তারিত জানুন" বা "আমাদের সম্পর্কে" ক্লিক করলে পপ-আপ মোডাল */}
      {showAboutModal && (
        <div
          onClick={() => setShowAboutModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A29]/65 backdrop-blur-sm overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-3d max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] relative space-y-5 my-auto"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD5] pb-4">
              <div className="space-y-1">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-[#F7F5F0] text-[#A68A64] border border-[#E6DFD5]">
                  {t[lang].subtitle}
                </span>
                <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-[#2C2A29]">
                  {t[lang].aboutHeading}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAboutModal(false)}
                className="font-bold text-xs sm:text-sm w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:bg-[#A68A64] hover:text-[#F7F5F0] text-[#2C2A29] transition-colors duration-300 cursor-pointer flex items-center justify-center"
                aria-label="Close About modal"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#5C5852]">
              {t[lang].aboutParagraphs.map((para, pIdx) => (
                <p key={pIdx} className={pIdx === 0 ? 'font-bold text-[#2C2A29]' : ''}>
                  {para}
                </p>
              ))}

              <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E6DFD5] space-y-1.5 text-xs sm:text-sm text-[#2C2A29]">
                <p className="font-bold">{t[lang].title}</p>
                <p className="text-[#5C5852] whitespace-pre-line">{t[lang].doctorInfo}</p>
                <p className="text-[#5C5852] pt-1">📍 {t[lang].addressText}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowAboutModal(false)
                  handleOpenBooking()
                }}
                className="bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {t[lang].bookingMainBtn}
              </button>
              <button
                type="button"
                onClick={() => setShowAboutModal(false)}
                className="bg-[#F7F5F0] text-[#2C2A29] hover:border-[#A68A64] border border-[#E6DFD5] transition-colors duration-300 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {t[lang].closeModalBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ডাক্তারের ক্রেডেনশিয়াল স্ট্রিপ */}
      <div className="w-full bg-[#FCFBF9] border-b border-[#E6DFD5] px-4 sm:px-6 md:px-12 py-4 transition-colors duration-300">
        <div className="card-3d max-w-7xl mx-auto rounded-2xl border border-[#E6DFD5] bg-[#F7F5F0]/60 px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 shrink-0 rounded-full bg-[#FCFBF9] border border-[#E6DFD5] flex items-center justify-center overflow-hidden p-0.5">
              <img src="/doctor_icon.png" alt={t[lang].title} className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base sm:text-lg md:text-xl text-[#2C2A29]">
                {t[lang].title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#A68A64]">
                {t[lang].subtitle}
              </p>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#5C5852] md:text-right whitespace-pre-line font-medium">
            {t[lang].doctorInfo}
          </div>
        </div>
      </div>

      {/* পপ-আপ বুকিং ফর্ম */}
      {showPopupBooking && !chamberNotice.isClosed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#2C2A29]/65 backdrop-blur-sm overflow-y-auto">
          <div className="card-3d max-w-xl w-full p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] relative my-auto">
            <div className="flex items-start justify-between gap-2 pb-2.5 sm:pb-4 mb-3 sm:mb-4 border-b border-[#E6DFD5]">
              <div className="space-y-0.5 sm:space-y-1">
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F7F5F0] text-[#A68A64] border border-[#E6DFD5]">
                  <span>📅</span>
                  <span>{lang === 'bn' ? 'সিরিয়াল বুকিং' : 'Online Booking'}</span>
                </span>
                <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#2C2A29] leading-snug">
                  {t[lang].bookingTitle}
                </h2>
                <p className="font-medium text-[11px] sm:text-xs text-[#5C5852]">
                  {t[lang].bookingSub}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPopupBooking(false)}
                className="font-bold text-xs sm:text-sm w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:bg-[#A68A64] hover:text-[#F7F5F0] text-[#2C2A29] transition-colors duration-300 cursor-pointer flex items-center justify-center"
                aria-label="Close booking modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3.5">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <div className="col-span-2">
                  <label className="block text-xs sm:text-sm font-semibold mb-1 text-[#2C2A29]">
                    {t[lang].patientName}
                  </label>
                  <input
                    type="text"
                    name="patient_name"
                    value={formData.patient_name}
                    onChange={handleChange}
                    required
                    placeholder={t[lang].patientNamePlaceholder}
                    className="font-body-ui w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl outline-none border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] text-xs sm:text-sm placeholder:text-[#5C5852]/70 focus:border-[#A68A64] transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-1 text-[#2C2A29]">
                    {t[lang].ageLabel}
                  </label>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder={t[lang].agePlaceholder}
                    className="font-body-ui w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl outline-none border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] text-xs sm:text-sm placeholder:text-[#5C5852]/70 focus:border-[#A68A64] transition-colors duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-1 text-[#2C2A29]">
                  {t[lang].phoneLabel}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 11)
                    setFormData((prev) => ({ ...prev, phone: val }))
                  }}
                  required
                  maxLength="11"
                  placeholder="017XXXXXXXX"
                  className="font-body-ui w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl outline-none border border-[#E6DFD5] bg-[#F7F5F0] text-[#2C2A29] text-xs sm:text-sm placeholder:text-[#5C5852]/70 focus:border-[#A68A64] transition-colors duration-300"
                />
              </div>

              <div className="p-2 sm:p-3 rounded-xl bg-[#F7F5F0]/80 border border-[#E6DFD5] space-y-1">
                <label className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2C2A29]">
                  <span className="text-[#A68A64]">🦷</span>
                  <span>{t[lang].serviceLabel}</span>
                </label>
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="font-body-ui appearance-none w-full pl-3 sm:pl-4 pr-9 py-2 sm:py-2.5 rounded-lg outline-none border border-[#DFD6C7] bg-[#FCFBF9] text-[#2C2A29] text-xs sm:text-sm font-medium shadow-2xs hover:border-[#A68A64] focus:border-[#A68A64] focus:ring-2 focus:ring-[#A68A64]/20 transition-all duration-300 cursor-pointer"
                  >
                    <option value="">{t[lang].serviceDefault}</option>
                    <option value={t[lang].service1}>{t[lang].service1}</option>
                    <option value={t[lang].service2}>{t[lang].service2}</option>
                    <option value={t[lang].service3}>{t[lang].service3}</option>
                    <option value={t[lang].service4}>{t[lang].service4}</option>
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[#A68A64]">
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 rounded-xl bg-[#F7F5F0]/80 border border-[#E6DFD5] space-y-1 min-w-0">
                  <label className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2C2A29]">
                    <span className="text-[#A68A64]">📆</span>
                    <span className="truncate">{t[lang].dateLabel}</span>
                  </label>
                  <div className="relative">
                    <select
                      name="appointment_date"
                      value={formData.appointment_date}
                      onChange={handleChange}
                      required
                      className="font-body-ui appearance-none w-full pl-2.5 sm:pl-3.5 pr-8 py-2 sm:py-2.5 rounded-lg outline-none border border-[#DFD6C7] bg-[#FCFBF9] text-[#2C2A29] text-xs sm:text-sm font-medium shadow-2xs hover:border-[#A68A64] focus:border-[#A68A64] focus:ring-2 focus:ring-[#A68A64]/20 transition-all duration-300 cursor-pointer truncate"
                    >
                      <option value="">{t[lang].dateDefault}</option>
                      {availableDates.map((item, index) => (
                        <option
                          key={index}
                          value={item.value}
                          disabled={item.isPast}
                          className={item.isPast ? 'text-[#5C5852]/50' : ''}
                        >
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[#A68A64]">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="p-2 sm:p-3 rounded-xl bg-[#F7F5F0]/80 border border-[#E6DFD5] space-y-1 min-w-0">
                  <label className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2C2A29]">
                    <span className="text-[#A68A64]">⏰</span>
                    <span className="truncate">{t[lang].timeLabel}</span>
                  </label>
                  <div className="relative">
                    <select
                      name="appointment_time"
                      value={formData.appointment_time}
                      onChange={handleChange}
                      required
                      className="font-body-ui appearance-none w-full pl-2.5 sm:pl-3.5 pr-8 py-2 sm:py-2.5 rounded-lg outline-none border border-[#DFD6C7] bg-[#FCFBF9] text-[#2C2A29] text-xs sm:text-sm font-medium shadow-2xs hover:border-[#A68A64] focus:border-[#A68A64] focus:ring-2 focus:ring-[#A68A64]/20 transition-all duration-300 cursor-pointer truncate"
                    >
                      <option value="">{t[lang].timeDefault}</option>
                      {rawTimes.map((time, index) => {
                        const slotKey = `${formData.appointment_date}|${time}`
                        const slotData = bookedSlotsCount[slotKey] || { total: 0, new: 0, old: 0 }
                        const isFull = slotData.total >= 2

                        return (
                          <option
                            key={index}
                            value={time}
                            disabled={isFull}
                            className={isFull ? 'text-rose-700' : ''}
                          >
                            {time} {isFull ? (lang === 'bn' ? '(বুকড)' : '(Full)') : ''}
                          </option>
                        )
                      })}
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[#A68A64]">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-5 py-2.5 sm:py-3 font-semibold text-xs sm:text-sm cursor-pointer mt-1 shadow-md"
              >
                {loading ? t[lang].submitting : t[lang].submitBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* কাস্টম নোটিশ মোডাল */}
      {customAlert.show && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-[#2C2A29]/60 backdrop-blur-sm">
          <div className="card-3d p-6 md:p-8 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] max-w-md w-full text-center space-y-5">
            <div className="w-14 h-14 bg-[#F7F5F0] border border-[#E6DFD5] text-[#A68A64] text-2xl rounded-full flex items-center justify-center mx-auto">
              ✦
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold text-[#2C2A29]">
                {lang === 'bn' ? 'মনোযোগ দিন' : 'Attention'}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#5C5852]">
                {customAlert.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCustomAlert({ show: false, message: '' })}
              className="w-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-7 py-3 font-semibold cursor-pointer"
            >
              {lang === 'bn' ? 'ঠিক আছে' : 'OK'}
            </button>
          </div>
        </div>
      )}

      {/* About Us সেকশন */}
      <section className="py-20 md:py-24 px-4 md:px-8">
        <div
          id="about-section"
          className="card-3d max-w-7xl mx-auto p-8 md:p-12 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] space-y-4 transition-colors duration-300"
        >
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#2C2A29]">
            {t[lang].aboutHeading}
          </h2>

          <div
            className={`relative overflow-hidden transition-all duration-500 ease-in-out ${
              isAboutExpanded ? 'max-h-[2600px]' : 'max-h-[260px] md:max-h-[300px]'
            }`}
          >
            <div className="space-y-3.5 text-sm md:text-base leading-relaxed text-[#5C5852]">
              {t[lang].aboutParagraphs.map((para, pIdx) => (
                <p key={pIdx} className={pIdx === 0 ? 'font-bold text-[#2C2A29]' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {!isAboutExpanded && (
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FCFBF9] via-[#FCFBF9]/80 to-transparent"
                aria-hidden="true"
              />
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setIsAboutExpanded((prev) => !prev)}
              aria-expanded={isAboutExpanded}
              className="inline-flex items-center gap-2 bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer shadow-sm"
            >
              <span>{isAboutExpanded ? t[lang].showLessBtn : t[lang].readMoreBtn}</span>
              <span className="text-xs">{isAboutExpanded ? '↑' : '↓'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* টিপস সেকশন */}
      <section className="py-20 md:py-24 px-4 md:px-8 bg-[#FCFBF9] border-y border-[#E6DFD5] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#2C2A29]">
              {t[lang].tipsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {tipsList.map((item, index) => {
              const isExpanded = Boolean(expandedTips[index])
              const titleText = lang === 'bn' ? item.titleBn : item.titleEn
              const bodyText = lang === 'bn' ? item.textBn : item.textEn

              return (
                <div
                  key={item.id}
                  className="card-3d rounded-2xl overflow-hidden border border-[#E6DFD5] bg-[#F7F5F0] flex flex-col transition-colors duration-300"
                >
                  <div className="relative h-48 w-full overflow-hidden border-b border-[#E6DFD5]">
                    <img
                      src={`/tips/${item.id}.jpeg`}
                      alt={titleText}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        if (!e.target.dataset.triedJpg) {
                          e.target.dataset.triedJpg = 'true'
                          e.target.src = `/tips/${item.id}.jpg`
                        } else {
                          e.target.onerror = null
                          e.target.src =
                            "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Crect fill='%23FCFBF9' width='400' height='250'/%3E%3Ctext fill='%232C2A29' font-family='sans-serif' font-size='14' font-weight='bold' x='50%25' y='50%25' text-anchor='middle'%3EMissing: " +
                            item.id +
                            '(.jpeg/.jpg)%3E%3C/text%3E%3C/svg%3E'
                        }
                      }}
                    />
                  </div>

                  <div className="p-5 bg-[#FCFBF9] flex-1 flex flex-col justify-between space-y-3 text-left">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-base md:text-lg tracking-tight text-[#2C2A29]">
                        {titleText}
                      </h3>

                      <div
                        className={`relative overflow-hidden transition-all duration-300 ${
                          isExpanded ? 'max-h-[2600px]' : 'max-h-24'
                        }`}
                      >
                        <div className="font-medium text-xs md:text-sm leading-relaxed text-[#5C5852]">
                          {renderFormattedTipText(bodyText)}
                        </div>

                        {!isExpanded && (
                          <div
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FCFBF9] to-transparent"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleTipExpand(index)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:bg-[#2C2A29] hover:text-[#F7F5F0] text-[#2C2A29] transition-colors duration-300 cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? lang === 'bn'
                              ? 'কম দেখুন'
                              : 'Show Less'
                            : lang === 'bn'
                            ? 'আরও পড়ুন'
                            : 'Read More'}
                        </span>
                        <span>{isExpanded ? '↑' : '↓'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* কেন আপনার জন্য আমরাই? সেকশন */}
      <section className="py-20 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A68A64]">
              {lang === 'bn' ? 'আমাদের বিশেষত্ব' : 'The Boutique Standard'}
            </span>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#2C2A29]">
              {t[lang].whyUsTitle}
            </h2>
          </div>

          <div className="space-y-8 md:space-y-10">
            {featureBoxes.map((box, index) => (
              <div
                key={index}
                className={`card-3d rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] p-2 transition-all duration-300 ${box.stepClass}`}
              >
                <div
                  className="relative p-8 md:p-14 min-h-[360px] md:min-h-[420px] rounded-2xl flex flex-col justify-end bg-cover bg-center overflow-hidden"
                  style={{ backgroundImage: `url(${box.bgImage})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A29]/90 via-[#2C2A29]/45 to-transparent"></div>

                  <div className="relative z-10 space-y-3 text-[#F7F5F0]">
                    <h3 className="font-heading text-2xl md:text-4xl font-bold text-[#F7F5F0]">{box.title}</h3>
                    <p className="text-sm md:text-base leading-relaxed text-[#D8CFC4] max-w-3xl">
                      {box.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ৮টি ভিডিও বক্স সেকশন */}
      <section
        id="contact-section"
        className="py-20 md:py-24 px-4 md:px-8 bg-[#FCFBF9] border-y border-[#E6DFD5] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#2C2A29]">
              {t[lang].videoTitle}
            </h2>
            {t[lang].videoSub ? (
              <p className="text-xs md:text-sm max-w-2xl mx-auto text-[#5C5852]">
                {t[lang].videoSub}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoList.map((vid, index) => (
              <div
                key={index}
                onClick={() => setSelectedVideo(vid)}
                className="card-3d p-5 rounded-2xl border border-[#E6DFD5] hover:border-[#A68A64] bg-[#F7F5F0] flex flex-col justify-between space-y-4 cursor-pointer transition-colors duration-300"
              >
                <div>
                  <h4 className="font-heading font-bold text-base text-[#2C2A29] leading-snug">
                    {vid.title}
                  </h4>
                </div>

                <div className="w-full h-32 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] flex flex-col items-center justify-center gap-1.5 text-xs font-medium text-[#5C5852] px-3 text-center">
                  <span className="text-base">🎬</span>
                  <span>{lang === 'bn' ? 'ভিডিও শীঘ্রই আসছে' : 'Video Coming Soon'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ভিডিও প্রিভিউ মোডাল */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A29]/65 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-3d max-w-xl w-full p-6 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] space-y-4"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD5] pb-3">
              <h3 className="font-heading text-lg font-bold text-[#2C2A29]">
                {selectedVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="font-bold text-xs w-8 h-8 shrink-0 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:bg-[#A68A64] hover:text-[#F7F5F0] text-[#2C2A29] transition-colors duration-300 cursor-pointer flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video w-full rounded-xl bg-[#2C2A29] text-[#F7F5F0] flex flex-col items-center justify-center p-4 text-center">
              {selectedVideo.videoUrl ? (
                <video src={selectedVideo.videoUrl} controls autoPlay className="w-full h-full rounded-xl" />
              ) : (
                <>
                  <p className="font-semibold text-sm">{selectedVideo.title}</p>
                  <p className="text-xs text-[#D8CFC4] mt-1">
                    {lang === 'bn'
                      ? 'এই ভিডিওর লিংক শীঘ্রই যুক্ত করা হবে।'
                      : 'Video link will be added soon.'}
                  </p>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed">
              {selectedVideo.summary}
            </p>
          </div>
        </div>
      )}

      {/* পেশেন্ট রিভিউ ও রেটিং সেকশন */}
      <section className="py-20 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="card-3d inline-block text-xs font-semibold uppercase tracking-widest text-[#A68A64] bg-[#FCFBF9] px-4 py-1.5 rounded-full border border-[#E6DFD5]">
              {lang === 'bn' ? 'রোগীদের মূল্যায়ন' : 'Testimonials'}
            </span>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-[#2C2A29] pt-1">
              {t[lang].reviewsTitle}
            </h2>
            <p className="text-sm md:text-base text-[#5C5852]">
              {t[lang].reviewsSub}
            </p>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-7 py-3 font-semibold cursor-pointer text-sm shadow-md"
              >
                {t[lang].addReviewBtn}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsList.map((rev, index) => (
              <div
                key={index}
                className="card-3d p-7 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] flex flex-col justify-between transition-colors duration-300 hover:border-[#A68A64]"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#A68A64] text-lg">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-sm md:text-base leading-relaxed italic text-[#5C5852]">
                    "{rev.review_text}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E6DFD5] flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-bold text-base text-[#2C2A29]">{rev.patient_name}</h4>
                    <p className="text-xs font-semibold text-[#A68A64]">{rev.location}</p>
                  </div>
                  <span className="text-xs text-[#5C5852]">
                    {new Date(rev.created_at || Date.now()).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* বিএমডিসি রেজিষ্ট্রেশন যাচাইয়ের প্রয়োজনীয়তা */}
      <section className="pb-20 md:pb-24 px-4 md:px-8">
        <div className="card-3d max-w-7xl mx-auto p-6 sm:p-8 md:p-12 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] space-y-5 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 shrink-0 rounded-full bg-[#F7F5F0] border border-[#E6DFD5] text-[#A68A64] flex items-center justify-center text-lg font-bold">
              ⚠️
            </span>
            <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-[#2C2A29]">
              {t[lang].bmdcTitle}
            </h2>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-[#5C5852]">
            {t[lang].bmdcBody}
          </p>

          <div className="pt-2">
            <a
              href="https://verify.bmdc.org.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-6 sm:px-8 py-3 sm:py-3.5 font-semibold text-xs sm:text-sm md:text-base shadow-md"
            >
              <span>🔗</span>
              <span>{t[lang].bmdcBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* রোগী নিজে রিভিউ সাবমিট করার পপ-আপ মোডাল */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A29]/60 backdrop-blur-sm overflow-y-auto">
          <div className="card-3d max-w-xl w-full p-6 md:p-8 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] relative my-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-xl md:text-2xl font-bold text-[#2C2A29] flex items-center gap-2">
                <span>✍️</span> {t[lang].reviewModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="font-bold text-sm px-3.5 py-1.5 rounded-full border border-[#E6DFD5] bg-[#F7F5F0] hover:bg-[#A68A64] hover:text-[#F7F5F0] text-[#2C2A29] transition-colors duration-300 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-[#2C2A29]">{t[lang].reviewNameLabel}</label>
                <input
                  type="text"
                  value={reviewForm.patient_name}
                  onChange={(e) => setReviewForm({ ...reviewForm, patient_name: e.target.value })}
                  required
                  placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your name'}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-[#2C2A29]">{t[lang].locationLabel}</label>
                <input
                  type="text"
                  value={reviewForm.location}
                  onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })}
                  placeholder={lang === 'bn' ? 'যেমন: পটিয়া, চট্টগ্রাম' : 'e.g. Patiya, Chattogram'}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-[#2C2A29]">{t[lang].ratingLabel}</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                  required
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="5">⭐⭐⭐⭐⭐ (5/5 - Excellent)</option>
                  <option value="4">⭐⭐⭐⭐ (4/5 - Very Good)</option>
                  <option value="3">⭐⭐⭐ (3/5 - Good)</option>
                  <option value="2">⭐⭐ (2/5 - Fair)</option>
                  <option value="1">⭐ (1/5 - Poor)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-[#2C2A29]">{t[lang].reviewTextLabel}</label>
                <textarea
                  rows="4"
                  value={reviewForm.review_text}
                  onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                  required
                  placeholder={
                    lang === 'bn'
                      ? 'আপনার অভিজ্ঞতা ও মতামত এখানে বিস্তারিত লিখুন...'
                      : 'Write your experience and feedback in detail...'
                  }
                  className={inputClass}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="w-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-7 py-3.5 font-semibold cursor-pointer"
              >
                {reviewSubmitting ? t[lang].reviewSubmitting : t[lang].reviewSubmitBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ফুটার */}
      <footer className="bg-[#2C2A29] text-[#D8CFC4] pt-20 pb-10 border-t border-[#A68A64]/25">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F7F5F0] text-[#2C2A29] flex items-center justify-center overflow-hidden p-0.5">
                <img src="/doctor_icon.png" alt={t[lang].title} className="w-full h-full object-contain" />
              </div>
              <span className="font-heading font-bold text-lg text-[#F7F5F0] tracking-tight">
                {t[lang].title}
              </span>
            </div>
            <p className="text-xs md:text-sm text-[#D8CFC4]/80 leading-relaxed">
              {lang === 'bn'
                ? 'আধুনিক প্রযুক্তি ও অভিজ্ঞ চিকিৎসকের নিবিড় তত্ত্বাবধানে নিরাপদ ও পেইনলেস ডেন্টাল কেয়ার নিশ্চিত করা আমাদের লক্ষ্য।'
                : 'Ensuring safe and painless dental care with modern technology and expert supervision.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/share/1ZfF826KUs/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1.5"
                title="Facebook"
              >
                <img src="/facebook.png" alt="FB" className="w-full h-full object-cover rounded-full" />
              </a>
              <a
                href="https://www.instagram.com/sakib.cmc?exln=MXQ0N214dDNyaTU4ZQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1.5"
                title="Instagram"
              >
                <img src="/instagram.png" alt="IG" className="w-full h-full object-cover rounded-full" />
              </a>
              <a
                href="https://wa.me/message/KBZOTSKH66H4P1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#A68A64] flex items-center justify-center overflow-hidden transition-colors duration-300 p-1.5"
                title="WhatsApp"
              >
                <img src="/whatsapp.png" alt="WhatsApp" className="w-full h-full object-cover rounded-full" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-[#F7F5F0] font-bold text-lg border-l-2 border-[#A68A64] pl-3">
              {lang === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" className="hover:text-[#A68A64] transition-colors duration-300">
                  {lang === 'bn' ? 'হোম পেজ' : 'Home'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowAboutModal(true)}
                  className="hover:text-[#A68A64] transition-colors duration-300 cursor-pointer text-left"
                >
                  {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
                </button>
              </li>
              <li>
                <a href="/services" className="hover:text-[#A68A64] transition-colors duration-300">
                  {lang === 'bn' ? 'সেবাসমূহ' : 'Services'}
                </a>
              </li>
              <li>
                <a href="/prescriptions" className="hover:text-[#A68A64] transition-colors duration-300">
                  {lang === 'bn' ? 'প্রেশক্রিপশন ও এক্স-রে ডাউনলোড' : 'Download Prescription & X-Ray'}
                </a>
              </li>
              <li>
                <a href="/gallery" className="hover:text-[#A68A64] transition-colors duration-300">
                  {lang === 'bn' ? 'গ্যালারি' : 'Gallery'}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-[#F7F5F0] font-bold text-lg border-l-2 border-[#A68A64] pl-3">
              {lang === 'bn' ? 'সময়সূচি' : 'Working Hours'}
            </h4>
            <div className="space-y-2 text-xs md:text-sm text-[#D8CFC4]">
              <p className="flex items-center gap-2">
                <span>📅</span>
                <span className="font-semibold text-[#F7F5F0]">
                  {lang === 'bn' ? 'শনিবার - বৃহস্পতিবার:' : 'Sat - Thu:'}
                </span>
              </p>
              <p className="text-[#A68A64] pl-6 font-medium">
                {lang === 'bn' ? 'বিকাল ৪:৩০ টা - রাত ৯:৩০ টা' : '4:30 PM - 9:30 PM'}
              </p>
              <p className="flex items-center gap-2 pt-2">
                <span>✦</span>
                <span className="text-[#D8CFC4]/80 font-medium">
                  {lang === 'bn' ? 'শুক্রবার: সম্পূর্ণ বন্ধ' : 'Friday: Closed'}
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-[#F7F5F0] font-bold text-lg border-l-2 border-[#A68A64] pl-3">
              {lang === 'bn' ? 'যোগাযোগ' : 'Contact Us'}
            </h4>
            <div className="space-y-3 text-xs md:text-sm">
              <p className="flex items-start gap-2">
                <span className="text-[#A68A64]">📍</span>
                <span>{t[lang].addressText}</span>
              </p>

              <div className="pt-1">
                <a
                  href="https://maps.app.goo.gl/4nNgwj68kE6okDZ96?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F7F5F0] text-[#2C2A29] hover:bg-[#A68A64] hover:text-[#F7F5F0] font-semibold px-5 py-2.5 rounded-full transition-colors duration-300 text-xs"
                >
                  <span>🗺️</span>
                  <span>{lang === 'bn' ? 'গুগল ম্যাপে লোকেশন দেখুন' : 'View on Google Maps'}</span>
                </a>
              </div>

              <p className="flex items-center gap-2 pt-1">
                <span className="text-[#A68A64]">📞</span>
                <a
                  href="tel:+8801816011701"
                  className="hover:text-[#A68A64] transition-colors duration-300 font-semibold text-[#F7F5F0]"
                >
                  +880 1816 011 701
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#A68A64]">✉️</span>
                <a
                  href="mailto:asir.mosaddeque@gmail.com"
                  className="hover:text-[#A68A64] transition-colors duration-300"
                >
                  asir.mosaddeque@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D8CFC4]/75 gap-4">
          <p>© 2026 Dr. Sakib Dental Care. All rights reserved.</p>
          <p className="font-medium text-[#A68A64]">developed by own(Dr. Asir Mosaddeque Sakib)</p>
        </div>
      </footer>

      {/* কন্টাক্ট মোডাল */}
      {isContactModalOpen && (
        <div
          onClick={() => setIsContactModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A29]/60 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-3d bg-[#FCFBF9] p-6 md:p-8 rounded-2xl border border-[#E6DFD5] max-w-md w-full relative space-y-6 text-[#2C2A29]"
          >
            <button
              type="button"
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-4 right-4 bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] font-bold w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 cursor-pointer text-sm"
            >
              ✕
            </button>

            <div className="border-b border-[#E6DFD5] pb-3">
              <h3 className="font-heading text-xl font-bold text-[#2C2A29]">
                {lang === 'bn' ? 'যোগাযোগ ও লোকেশন' : 'Contact & Location'}
              </h3>
              <p className="text-xs text-[#5C5852] mt-1">
                {lang === 'bn'
                  ? 'ডাঃ আসির মোসাদ্দেক সাকিব ডেন্টাল কেয়ার'
                  : 'Dr. Asir Mosaddeque Sakib Dental Care'}
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 bg-[#F7F5F0] p-3.5 rounded-2xl border border-[#E6DFD5]">
                <span className="text-[#A68A64] text-lg">📍</span>
                <span className="text-[#5C5852]">{t[lang].addressText}</span>
              </div>

              <div>
                <a
                  href="https://maps.app.goo.gl/4nNgwj68kE6okDZ96?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] font-semibold px-7 py-3 rounded-full transition-colors duration-300 text-sm"
                >
                  <span>🗺️</span>
                  <span>{lang === 'bn' ? 'গুগল ম্যাপে লোকেশন দেখুন' : 'View on Google Maps'}</span>
                </a>
              </div>

              <div>
                <a
                  href="tel:+8801816011701"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F7F5F0] text-[#2C2A29] hover:border-[#A68A64] border border-[#E6DFD5] font-semibold px-7 py-3 rounded-full transition-colors duration-300 text-sm"
                >
                  <span>📞</span>
                  <span>+880 1816 011 701</span>
                </a>
              </div>

              <div>
                <a
                  href="https://wa.me/message/KBZOTSKH66H4P1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] font-semibold px-7 py-3 rounded-full transition-colors duration-300 text-sm"
                >
                  <span>💬</span>
                  <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে যোগাযোগ করুন' : 'Chat on WhatsApp'}</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#5C5852]">
                <span>✉️</span>
                <a
                  href="mailto:asir.mosaddeque@gmail.com"
                  className="hover:text-[#A68A64] transition-colors duration-300"
                >
                  asir.mosaddeque@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* সাকসেস মোডাল */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A29]/60 backdrop-blur-sm">
          <div className="card-3d p-6 md:p-8 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] max-w-md w-full text-center space-y-4">
            <div className="w-16 h-16 text-[#F7F5F0] text-3xl rounded-full flex items-center justify-center mx-auto bg-[#2C2A29]">
              ✓
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#2C2A29]">{t[lang].successTitle}</h3>
            <p className="text-sm leading-relaxed text-[#5C5852]">{t[lang].successMsg}</p>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-7 py-3 font-semibold cursor-pointer"
            >
              {t[lang].closeModalBtn}
            </button>
          </div>
        </div>
      )}

      {/* চেম্বার ক্লোজড নোটিশ মোডাল */}
      {showChamberClosedModal && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-[#2C2A29]/60 backdrop-blur-sm">
          <div className="card-3d p-6 md:p-8 rounded-2xl border border-[#E6DFD5] bg-[#FCFBF9] text-[#2C2A29] max-w-md w-full text-center space-y-4">
            <div className="w-16 h-16 text-[#F7F5F0] text-3xl rounded-full flex items-center justify-center mx-auto bg-[#A68A64]">
              ✦
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#2C2A29]">
              {lang === 'bn' ? chamberNotice.titleBn : chamberNotice.titleEn}
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-[#2C2A29]">
              {lang === 'bn' ? chamberNotice.messageBn : chamberNotice.messageEn}
            </p>
            <button
              type="button"
              onClick={() => setShowChamberClosedModal(false)}
              className="w-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] transition-colors duration-300 rounded-full px-7 py-3 font-semibold cursor-pointer"
            >
              {t[lang].closeModalBtn}
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
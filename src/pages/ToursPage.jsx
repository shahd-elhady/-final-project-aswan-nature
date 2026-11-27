import React, { useState, useEffect, useRef } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import {
  Compass,
  ArrowRight,
  ArrowDown,
  Clock,
  Sparkles,
  Footprints,
  Mountain,
  Waves,
  Trees,
  Check
} from 'lucide-react';
import { BookingDrawer } from '../components/tours/BookingDrawer';

export const ToursPage = () => {
  const context = useOutletContext() || {};
  const { currentLang = 'EN', handleOpenBooking } = context;
  const isAr = currentLang === 'AR';
  const [searchParams] = useSearchParams();

  // Booking states
  const [bookingTourId, setBookingTourId] = useState('nile-tour');
  const [isBookingDrawerOpen, setIsBookingDrawerOpen] = useState(false);

  // Special tour chosen activity interactive preview state
  const [selectedSpecialActivity, setSelectedSpecialActivity] = useState(0);

  // Trail Scroll Progress State
  const trailContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Check URL query parameters for pre-opened bookings
  useEffect(() => {
    const tourParam = searchParams.get('tour');
    if (tourParam) {
      if (tourParam.includes('reservoir') || tourParam === 'reservoir-tour') {
        setBookingTourId('reservoir-tour');
      } else if (tourParam.includes('special') || tourParam === 'special-tour') {
        setBookingTourId('special-tour');
      } else {
        setBookingTourId('nile-tour');
      }
      setIsBookingDrawerOpen(true);
    }
  }, [searchParams]);

  // Track scroll progress along the tours trail container
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setScrollProgress(1);
      return;
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!trailContainerRef.current) {
            ticking = false;
            return;
          }
          const rect = trailContainerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          // Progress starts when top of container reaches 65% of viewport and completes near bottom
          const start = windowHeight * 0.65;
          const totalDistance = rect.height;
          const currentDistance = start - rect.top;
          const rawProgress = Math.min(Math.max(currentDistance / totalDistance, 0), 1);
          setScrollProgress(rawProgress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Unified Booking Handler connecting to existing booking system
  const handleBook = (tourKey, exactTourName) => {
    setBookingTourId(tourKey);
    if (typeof handleOpenBooking === 'function') {
      handleOpenBooking(exactTourName);
    } else {
      setIsBookingDrawerOpen(true);
    }
  };

  const handleSmoothScrollToTours = () => {
    const element = document.getElementById('tours-trail');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Special Tour 4 Custom Activities Data (as specified)
  const specialActivities = [
    {
      id: 'hiking',
      number: '01',
      title: 'Hiking in nature',
      titleAr: 'هايكنج ومسارات في الطبيعة',
      desc: 'Wander across ancient geological trails and secluded granite slopes above the Nile.',
      descAr: 'استكشاف مسارات المشي الطبيعية بين صخور الجرانيت العريقة ومطلات النيل الأخاذة.',
      image: '/gallery-images/s10.jpg',
      icon: Footprints
    },
    {
      id: 'camel',
      number: '02',
      title: 'Camel riding',
      titleAr: 'ركوب الجمال في الطبيعة',
      desc: 'Gentle desert-riverbank trek through timeless dunes and tranquil vistas.',
      descAr: 'رحلة ركوب جمال هادئة بمحاذاة الكثبان الرملية الذهبية وضفاف النهر.',
      image: '/gallery-images/s1.jpg',
      icon: Mountain
    },
    {
      id: 'nubian-village',
      number: '03',
      title: 'Nubian village tour',
      titleAr: 'جولة القرية النوبية',
      desc: 'Discover living heritage, traditional architecture, vibrant colors, and hospitality.',
      descAr: 'التعرف على البيوت التراثية الملونة وعادات الضيافة وأصالة الثقافة النوبية.',
      image: '/gallery-images/167082554_464680734956503_6376588374434058099_n-1-636x426.jpg',
      icon: Waves
    },
    {
      id: 'botanical-garden',
      number: '04',
      title: 'Botanical Garden visit',
      titleAr: 'زيارة حديقة النباتات',
      desc: 'Stroll beneath historic exotic palms and royal trees hosting rare singing avians.',
      descAr: 'جولة استرخاء في جزيرة النباتات الاستوائية بين الأشجار النادرة وظلال النخيل الملكي.',
      image: '/gallery-images/10-636x426.jpg',
      icon: Trees
    }
  ];

  return (
    <div className="bg-[#FAFDF8] text-[#13231B] selection:bg-[#2BE019] selection:text-black overflow-x-hidden min-h-screen font-sans">

      {/* ============================================================ */}
      {/* 1. CINEMATIC FULL-BLEED HERO SECTION                         */}
      {/* ============================================================ */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden">
        {/* Full-bleed Nile Photography */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero-aswan-nile-2x.webp"
            alt="Scenic Nile River and Granite Islets in Aswan"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          {/* Seamless natural dark gradient scrim — softly blending into page background without harsh white fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1810]/85 via-[#0A1810]/60 to-[#0A1810]/40" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAFDF8] via-[#FAFDF8]/40 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center pt-32 pb-24">
          {/* Subtle Organic Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs sm:text-sm font-medium tracking-wider uppercase mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#2BE019]" />
            <span>{isAr ? 'رحلات استكشاف الطبيعة والحياة البرية' : 'NATURE & RIVER DISCOVERY EXPEDITIONS'}</span>
          </div>

          {/* Main Heading (Exact as requested) */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-sm font-heading">
            {isAr ? 'استكشف أسوان عبر الطبيعة' : 'Explore Aswan Through Nature'}
          </h1>

          {/* Supporting Text (Exact as requested) */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/90 font-light leading-relaxed mb-10 drop-shadow-xs">
            {isAr
              ? 'اكتشف جمال النيل، استكشف جزره، راقب أنواع الطيور الفريدة، وعش تجربة أسوان عبر مغامرات لا تُنسى.'
              : 'Discover the beauty of the Nile, explore its islands, observe unique bird species, and experience Aswan through unforgettable adventures.'}
          </p>

          {/* CTA Button (Exact as requested: Explore Our Tours) */}
          <div className="flex items-center justify-center">
            <button
              onClick={handleSmoothScrollToTours}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2BE019] hover:bg-[#25c415] text-[#0A1810] font-semibold text-base tracking-wide shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              <span>{isAr ? 'استكشف جولاتنا' : 'Explore Our Tours'}</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. INTRODUCTORY SECTION – DISCOVER THE JOURNEY               */}
      {/* ============================================================ */}
      <section className="relative py-20 sm:py-28 px-6 sm:px-8 max-w-5xl mx-auto">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0a515b]/10 text-[#0a515b] text-xs font-medium uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>{isAr ? 'فلسفة الاستكشاف' : 'THE NATURAL JOURNEY'}</span>
          </div>

          {/* Suggested Heading (Exact as requested) */}
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#13231B] leading-tight font-heading">
            {isAr
              ? 'كل رحلة تكشف جانباً جديداً من أسوان'
              : 'Every Journey Reveals a New Side of Aswan'}
          </h2>

          {/* Supporting Text (Exact as requested) */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#4E6254] font-light leading-relaxed">
            {isAr
              ? 'من رحلات القوارب الهادئة عبر النيل إلى مراقبة الطيور والمغامرات الخاصة، اكتشف الجمال الطبيعي والتجارب الفريدة التي تجعل من أسوان وجهة استثنائية.'
              : 'From peaceful boat trips across the Nile to birdwatching and private adventures, discover the natural beauty and unique experiences that make Aswan special.'}
          </p>

          {/* Subtle Organic Divider */}
          <div className="w-12 h-0.5 bg-[#CBDCCB] mx-auto mt-6" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. TOURS TRAIL (WINDING SVG TRAIL ILLUMINATING ON SCROLL)    */}
      {/* ============================================================ */}
      <div
        id="tours-trail"
        ref={trailContainerRef}
        className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pb-28"
      >
        {/* Animated Winding Forest Trail SVG Line (Desktop Only) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden z-0">
          <svg
            className="w-full h-full"
            viewBox="0 0 1152 2400"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Luminous Glow Filter */}
              <filter id="trail-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>

              {/* Luminous Gradient */}
              <linearGradient id="luminous-trail-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2BE019" />
                <stop offset="50%" stopColor="#48e714" />
                <stop offset="100%" stopColor="#2BE019" />
              </linearGradient>
            </defs>

            {/* Background Muted/Dimmer Base Trail Path */}
            <path
              d="M 576 40 C 650 350, 480 650, 576 950 C 670 1250, 480 1550, 576 1850 C 630 2050, 576 2200, 576 2350"
              stroke="#D3E0D0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />

            {/* Foreground Luminous Glowing Path — Lights up according to scroll progress */}
            <path
              d="M 576 40 C 650 350, 480 650, 576 950 C 670 1250, 480 1550, 576 1850 C 630 2050, 576 2200, 576 2350"
              stroke="url(#luminous-trail-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#trail-glow)"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - scrollProgress}
              style={{
                transition: 'stroke-dashoffset 0.15s linear'
              }}
            />
          </svg>
        </div>

        <div className="relative z-10 space-y-28 sm:space-y-40">

          {/* ------------------------------------------------------------ */}
          {/* TOUR 01 – NILE TOUR (Calm, Wide Nature Exploration)         */}
          {/* ------------------------------------------------------------ */}
          <section id="nile-tour" className="relative scroll-mt-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              
              {/* Image side (7 cols) */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/10]">
                  <img
                    src="/gallery-images/10-636x426.jpg"
                    alt="Peaceful boat trip through rocky and sandy islands in Aswan"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle tonal gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1810]/60 via-transparent to-transparent" />
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A1810]/75 backdrop-blur-md text-white text-xs font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#2BE019]" />
                    <span>{isAr ? 'المدة: ساعتان' : 'DURATION: 2 Hours'}</span>
                  </div>
                </div>
              </div>

              {/* Text side (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#0a515b] font-semibold block mb-2">
                    01 • {isAr ? 'جولة النيل' : 'Nile Tour'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#13231B] leading-tight font-heading mb-4">
                    {isAr ? 'اكتشف النيل بما يفوق المألوف' : 'Discover the Nile Beyond the Ordinary'}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4E6254] font-light leading-relaxed">
                    {isAr
                      ? 'عش تجربة جمال النيل في رحلة هادئة بالقارب عبر جزره الصخرية والرملية، بعيداً عن صخب الزحام. اكتشف الجانب الطبيعي لأسوان، راقب مختلف أنواع الطيور في موائلها الطبيعية، واستمتع بالمشروبات المنعشة وأصوات الطبيعة النقية.'
                      : 'Experience the beauty of the Nile on a peaceful boat trip through its rocky and sandy islands, away from the crowds. Discover the natural side of Aswan, observe different bird species in their natural habitat, enjoy refreshing drinks, and immerse yourself in the sounds of nature.'}
                  </p>
                </div>

                {/* What to Expect (Refined editorial list, clean and unobtrusive) */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#13231B] block">
                    {isAr ? 'ماذا تتوقع:' : 'WHAT TO EXPECT:'}
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#384C3E] font-light">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'رحلة بالقارب لمدة ساعتين.' : '2-hour boat trip.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'استكشاف الجزر الصخرية والرملية.' : 'Explore rocky and sandy islands.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'زيارة منطقة غرب سهيل.' : 'Visit West Suhail area.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'مراقبة الطيور واكتشاف أنواعها المختلفة.' : 'Birdwatching and discovering different bird species.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'تقديم مشروبات منعشة خلال الرحلة.' : 'Drinks served during the trip.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'الاستمتاع بأجواء هادئة وأصوات الطبيعة.' : 'Enjoy a peaceful atmosphere and the sounds of nature.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'العودة عبر طريق مختلف لاكتشاف مناظر جديدة.' : 'Return through a different route to discover new views.'}</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleBook('nile-tour', 'Nile Tour')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0a515b] hover:bg-[#073b42] text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    <span>{isAr ? 'احجز جولة النيل' : 'Book Nile Tour'}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>

            </div>
          </section>

          {/* ------------------------------------------------------------ */}
          {/* TOUR 02 – ASWAN RESERVOIR BIRDS TOUR (Discovery & Exploration)*/}
          {/* ------------------------------------------------------------ */}
          <section id="reservoir-birds-tour" className="relative scroll-mt-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              
              {/* Text side (5 cols - Left on desktop to alternate naturally) */}
              <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#0a515b] font-semibold block mb-2">
                    02 • {isAr ? 'جولة طيور خزان أسوان' : 'Aswan Reservoir Birds Tour'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#13231B] leading-tight font-heading mb-4">
                    {isAr ? 'اكتشف أسوان عبر الطبيعة والمغامرة' : 'Discover Aswan Through Nature & Adventure'}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4E6254] font-light leading-relaxed">
                    {isAr
                      ? 'تجربة فريدة تجمع بين مراقبة الطيور، استكشاف الطبيعة، والاستمتاع بالأنشطة المحلية. اكتشف أنواع الطيور المختلفة في المنطقة، وعش أجواء أسوان الساحرة، مع إمكانية اختيار نشاط إضافي لاستكشاف المدينة بطريقة أكثر إثارة.'
                      : 'A unique experience that combines birdwatching, exploring nature, and enjoying local activities. Discover different bird species in the area, enjoy the atmosphere of Aswan, and choose an extra activity to explore the city in a more exciting way.'}
                  </p>
                </div>

                {/* Experience Highlights (Clean list, no duration displayed) */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#13231B] block">
                    {isAr ? 'أبرز مميزات التجربة:' : 'EXPERIENCE HIGHLIGHTS:'}
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#384C3E] font-light">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'مراقبة الطيور.' : 'Birdwatching.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'اكتشاف أنواع الطيور المختلفة في المنطقة.' : 'Discover different bird species in the area.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'استكشاف الطبيعة.' : 'Explore nature.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'الاستمتاع بأجواء أسوان.' : 'Enjoy the atmosphere of Aswan.'}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a515b] mt-2 shrink-0" />
                      <span>{isAr ? 'اختيار نشاط إضافي لاستكشاف المدينة بطريقة أكثر إثارة.' : 'Choose an extra activity to explore the city in a more exciting way.'}</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleBook('reservoir-tour', 'Aswan Reservoir Birds Tour')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#13231B] hover:bg-[#203a2c] text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    <span>{isAr ? 'احجز جولة خزان أسوان' : 'Book Reservoir Birds Tour'}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>

              {/* Image side (7 cols - Right on desktop) */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/10]">
                  <img
                    src="/assets/stork.webp"
                    alt="Aswan Reservoir Birds Tour landscape and species"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1810]/60 via-transparent to-transparent" />
                </div>
              </div>

            </div>
          </section>

          {/* ------------------------------------------------------------ */}
          {/* TOUR 03 – SPECIAL TOUR (Tailored Private Adventure)          */}
          {/* ------------------------------------------------------------ */}
          <section id="special-tour" className="relative scroll-mt-28">
            <div className="p-8 sm:p-12 lg:p-14 rounded-3xl bg-[#0F2116] text-white shadow-xl space-y-10">
              
              <div className="max-w-3xl space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#2BE019] font-medium block">
                  03 • {isAr ? 'الجولة الخاصة' : 'Special Tour'}
                </span>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight font-heading">
                  {isAr ? 'مغامرتك الخاصة في أسوان' : 'Your Private Adventure in Aswan'}
                </h3>
                
                {/* Main Tagline */}
                <p className="text-sm sm:text-base font-medium text-[#2BE019]">
                  {isAr
                    ? 'يوم واحد. تجارب مختلفة. طريقتك الخاصة لاستكشاف أسوان.'
                    : 'One day. Different experiences. Your own way to explore Aswan.'}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
                  {isAr
                    ? 'استمتع بجولة خاصة تجمع بين مراقبة الطيور والأنشطة المشوقة. اقضِ يوماً كاملاً في استكشاف أسوان، يبدأ بتجربة مراقبة الطيور، يليه الغداء ووقت للاسترخاء، ثم واصل رحلتك مع نشاط إضافي من اختيارك.'
                    : 'Enjoy a private tour that combines birdwatching with exciting activities. Spend a full day exploring Aswan, starting with a birdwatching experience, followed by lunch and time to relax, then continue your journey with an additional activity of your choice.'}
                </p>

                {/* Closing Description */}
                <p className="text-xs sm:text-sm text-[#D8C7A5] font-light">
                  {isAr
                    ? 'مزيج استثنائي يجمع بين مراقبة الطيور، الثقافة الأصيلة، والمغامرة.'
                    : 'A unique combination of birdwatching, culture, and adventure.'}
                </p>
              </div>

              {/* What to Expect */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/90 block">
                  {isAr ? 'ماذا تتوقع:' : 'WHAT TO EXPECT:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs sm:text-sm text-white/80 font-light">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#2BE019] font-semibold block mb-1">01</span>
                    <span>{isAr ? 'تجربة مراقبة الطيور لمدة ساعتين.' : '2-hour birdwatching experience.'}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#2BE019] font-semibold block mb-1">02</span>
                    <span>{isAr ? 'اكتشاف المنطقة وأنواع الطيور المحلية.' : 'Discover the area and local bird species.'}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#2BE019] font-semibold block mb-1">03</span>
                    <span>{isAr ? 'الاستمتاع بالتصوير الفوتوغرافي والطبيعة المحيطة.' : 'Enjoy photography and the surrounding nature.'}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#2BE019] font-semibold block mb-1">04</span>
                    <span>{isAr ? 'الغداء ووقت للاسترخاء.' : 'Lunch and time to relax.'}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#2BE019] font-semibold block mb-1">05</span>
                    <span>{isAr ? 'ساعتان من الأنشطة الإضافية.' : 'Two hours of additional activities.'}</span>
                  </div>
                </div>
              </div>

              {/* Choose Your Additional Activity (Clean, unified selection) */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2BE019] block">
                  {isAr ? 'اختر نشاطك الإضافي:' : 'CHOOSE YOUR ADDITIONAL ACTIVITY:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {specialActivities.map((act, idx) => {
                    const isSelected = selectedSpecialActivity === idx;
                    const Icon = act.icon;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setSelectedSpecialActivity(idx)}
                        className={`text-left rtl:text-right p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-white/15 border-[#2BE019]'
                            : 'bg-white/5 border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3 w-full">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-[#2BE019]' : 'text-white/60'}`} />
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${isSelected ? 'bg-[#2BE019] text-black font-bold' : 'border border-white/30 text-transparent'}`}>
                            <Check className="w-2.5 h-2.5" />
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white mb-1">
                            {isAr ? act.titleAr : act.title}
                          </div>
                          <div className="text-xs text-white/70 font-light leading-relaxed">
                            {isAr ? act.descAr : act.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration & Booking Action */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-white/90">
                  <Clock className="w-4 h-4 text-[#2BE019]" />
                  <span>{isAr ? 'المدة: ٦ ساعات (6 Hours)' : 'DURATION: 6 Hours'}</span>
                </div>

                <button
                  onClick={() => handleBook('special-tour', 'Special Tour')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2BE019] hover:bg-[#25c415] text-[#0A1810] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'احجز الجولة الخاصة' : 'Book Special Tour'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

            </div>
          </section>

        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. FINAL CTA SECTION                                         */}
      {/* ============================================================ */}
      <section className="relative py-24 sm:py-32 px-6 sm:px-8 text-center border-t border-[#CBDCCB]/50 bg-gradient-to-b from-[#FAFDF8] to-[#F1F6EE]">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a515b]/10 text-[#0a515b] text-xs font-medium uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#2BE019]" />
            <span>{isAr ? 'بداية المغامرة' : 'BEGIN YOUR DISCOVERY'}</span>
          </div>

          {/* Heading (Exact as requested) */}
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#13231B] font-heading tracking-tight">
            {isAr ? 'مغامرتك القادمة تبدأ هنا' : 'Your Next Adventure Starts Here'}
          </h2>

          {/* Supporting Text (Exact as requested) */}
          <p className="max-w-xl mx-auto text-base sm:text-lg text-[#4E6254] font-light leading-relaxed">
            {isAr
              ? 'اكتشف الجمال الطبيعي لأسوان واختر التجربة التي تخاطب شغفك.'
              : 'Discover the natural beauty of Aswan and choose the experience that speaks to you.'}
          </p>

          {/* CTA Button (Exact as requested: Book Your Experience) */}
          <div className="pt-4 flex items-center justify-center">
            <button
              onClick={() => handleBook(bookingTourId, 'Nile Tour')}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0a515b] hover:bg-[#073b42] text-white font-medium text-base shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>{isAr ? 'احجز تجربتك' : 'Book Your Experience'}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Booking Drawer Integration */}
      <BookingDrawer
        isOpen={isBookingDrawerOpen}
        onClose={() => setIsBookingDrawerOpen(false)}
        initialTourId={bookingTourId}
        isAr={isAr}
      />

    </div>
  );
};

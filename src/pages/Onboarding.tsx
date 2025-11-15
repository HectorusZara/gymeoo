import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const slides = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA25wt44-9p_w7059TIZsgz6Azw8csEQIfZA4aDsDTVUgLPrO1KsdeJVs-ZQrxw3yABqNTRDx6dzcF2s6htHz07kP1xsirjZhgOsvGbT_LQX39DE3RlSB3sPa_jCuyRzbenAq_cJe8Mt7-U9kv-JdAWvQGZ-e6c_h796VKgipIcdHQFEPsFRkvGCenCn2xRC-Ka5t1EbTElB8eBoWPrmNYU2cpX2cr9AhFOZ7KxMLHS-yxG3ykXF59TX9twothjdp2fw8LqqfR2GmcN",
    title: "Repousse tes limites.",
    subtitle: "Gyméoo t’accompagne à chaque séance.",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBatBahhGAJaAxHVc4Wfm-k9uhWmmD7WAmwOFU51tDtyIzcgtiZpn0eYIpstDsf9c9bQ9-2RM5Wd50l1bAiTIGbfCbdTH-0WQWzdsw6T3TP18gGoQVARDy8hEb7y7mAd0gGjBNIi547vejCtA3TZ2UOFADhLYviySFC7eCFz_SIC6dSnlgIq1yK5tSU9hQdMtcrvagAzUvSYd21ZTCoD_11m8WwTzRs_jyGLCkbGp5EYB_VjJjjmNIzgwIl3IvFowsfJYHZsb16a_g0",
    title: "Ton entraînement, connecté.",
    subtitle: "Suis ton abonnement, tes performances et ton évolution en temps réel.",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2s8NDN7PiXDd3GM4_bMEg97yzwwiu1XVe2jT6RpKQrCVsawLHhvjZGvVj2VqEekomed-2USuXTRb-ti7Gjb5az-ffQkXVJcZDD0lvBq4fONHz5Q0nWR2rhgrxCzOPnAMCSkwt-C28C3cgbcMvF30v4rTXfvB42zOxxI3E8QTKM-lsmxv6wmVqUux92CWFoJBWlLWjr2TdqR8EzkxmHiJpRpVmJ3GUK3qn1GR4VDLNQwjjS9HjAg1tq8isGeqjxZKzmdimh9h4zupc",
    title: "Des services pensés pour toi.",
    subtitle: "Coaching, cours, abonnements… tout en un seul endroit.",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU7Lbusqcjm7mOuTKSDLuUmT1gUPypCWLAqI1MFC1p9CCSl3NuZiwx9KXzLtwLFhY4bgALlBDlxd_5MQ7QWKi3aLaAniD956OYfL_tK2mcTXodOg6BgCaRenWLTXZWq_Q0-1O3WbJ0fw0wpYZOap6TxAtjjc1pBMYNg9lDXr8sf7ZXec6U0DfCZrui10Ty1gVK6IOGFJGq2O91HoUl-8_oaGCrkVKzrFHRMwFqh7zeIlfwRkuPE-s6sH6IHH1xwBm_djEtY6s-ukE5",
    title: "Prêt à commencer ?",
    subtitle: "Scanne, paie, t’entraînes. Aussi simple que ça.",
  },
];

export const Onboarding = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const handleSlideChange = (swiper: any) => {
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <div className="relative flex h-screen min-h-[600px] w-full max-w-md mx-auto flex-col overflow-hidden bg-gradient-to-t from-black to-[#E52D27]">
      {activeIndex < 3 && (
        <header className="absolute top-0 left-0 right-0 z-10 p-4">
          <div className="flex justify-end">
            <button
              onClick={() => navigate('/login')}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-transparent text-white/70 text-sm font-bold leading-normal tracking-[0.015em] hover:text-white transition-colors"
            >
              <span className="truncate">Passer</span>
            </button>
          </div>
        </header>
      )}
      <Swiper
        modules={[Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        onSlideChange={handleSlideChange}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col h-screen">
              <div className="flex-grow">
                <div
                  className="w-full h-full bg-center bg-no-repeat bg-cover flex flex-col justify-end"
                  style={{ backgroundImage: `url("${slide.image}")` }}
                ></div>
              </div>
              <div className="pb-6 pt-8">
                <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight px-6 text-center pb-3">
                  {slide.title}
                </h1>
                <p className="text-white/80 text-base font-normal leading-normal px-6 text-center">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <footer className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center p-6 space-y-6">
        <div className="flex w-full flex-row items-center justify-center gap-3">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full ${activeIndex === index ? 'bg-white' : 'bg-white/30'}`}
            ></div>
          ))}
        </div>
        <div className="h-12 w-full">
          {activeIndex === 3 && (
            <button
              onClick={() => navigate('/login')}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 w-full bg-white text-black text-base font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Commencer</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

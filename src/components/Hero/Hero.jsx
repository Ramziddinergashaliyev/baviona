import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import vd from '../../assets/video/bg-vd.mp4';
import './Hero.scss';

const Hero = () => {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setReady(true);
    }
  }, []);

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className={`hero__bg${ready ? ' hero__bg--ready' : ''}`}
        src={vd}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setReady(true)}
      />
      <div className="hero__overlay" />

      <div className="hero__container container">
        <span className="hero__badge">
          <i /> {t('hero.badge')}
        </span>

        <h1 className="hero__title">
          {t('hero.title')}
          <span className="hero__title-accent">{t('hero.titleAccent')}</span>
        </h1>

        <p className="hero__text">{t('hero.text')}</p>

        <div className="hero__actions">
          <a href="/services" className="hero__btn">
            {t('hero.explore')} <FiArrowRight />
          </a>
          <a href="/contact" className="hero__btn hero__btn--ghost">
            <FiMail /> {t('hero.contact')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
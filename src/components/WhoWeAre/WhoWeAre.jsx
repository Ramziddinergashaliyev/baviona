import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import img1 from '../../assets/who1.webp';
import img2 from '../../assets/who2.webp';
import img3 from '../../assets/who3.webp';
import './WhoWeAre.scss';

const cards = [
  { key: 'sourcing', img: img1 },
  { key: 'quality', img: img2 },
  { key: 'logistics', img: img3 },
];

const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
};

const WhoWeAre = () => {
  const { t } = useTranslation();
  const [ref, visible] = useInView();

  return (
    <section ref={ref} className={`who ${visible ? 'who--visible' : ''}`}>
      <span className="who__blob who__blob--1" />
      <span className="who__blob who__blob--2" />

      <div className="who__container container">
        <div className="who__info">
          <span className="who__tag">{t('who.tag')}</span>
          <h2 className="who__title">
            {t('who.title')} <span>{t('who.titleAccent')}</span>
          </h2>
          <p className="who__text">{t('who.text')}</p>
          <a href="/about" className="who__btn">
            {t('who.button')} <FiArrowRight />
          </a>
        </div>

        {cards.map((c, i) => (
          <article key={c.key} className="who__card" style={{ '--i': i }}>
            <div className="who__card-media">
              <img className="who__card-img" src={c.img} alt={t(`who.cards.${c.key}.title`)} />
              <span className="who__card-num">0{i + 1}</span>
              <span className="who__card-arrow">
                <FiArrowUpRight />
              </span>
            </div>
            <div className="who__card-body">
              <h4 className="who__card-title">{t(`who.cards.${c.key}.title`)}</h4>
              <p className="who__card-text">{t(`who.cards.${c.key}.text`)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhoWeAre;
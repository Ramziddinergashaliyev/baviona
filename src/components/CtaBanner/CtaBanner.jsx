// import { useEffect, useRef, useState } from 'react';
// import { FiArrowRight, FiPhone } from 'react-icons/fi';
// import './CtaBanner.scss';

// const useInView = (threshold = 0.25) => {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold }
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [threshold]);

//   return [ref, visible];
// };

// const CtaBanner = () => {
//   const [ref, visible] = useInView();

//   return (
//     <section ref={ref} className={`cta ${visible ? 'cta--visible' : ''}`}>
//       <div className="cta__overlay" />
//       <span className="cta__orb cta__orb--1" />
//       <span className="cta__orb cta__orb--2" />

//       <div className="cta__container container">
//         <div className="cta__panel">
//           <div className="cta__content">
//             <span className="cta__tag">
//               <i /> Let's Work Together
//             </span>
//             <h3 className="cta__title">Become Our Trade Partner</h3>
//             <p className="cta__text">Let's create new opportunities together.</p>
//           </div>

//           <div className="cta__actions">
//             <a href="/contact" className="cta__btn">
//               Get a Quote <FiArrowRight />
//             </a>
//             <a href="/contact" className="cta__btn cta__btn--ghost">
//               <FiPhone /> Contact Us
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CtaBanner;

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import './CtaBanner.scss';

const useInView = (threshold = 0.25) => {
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

const CtaBanner = () => {
  const { t } = useTranslation();
  const [ref, visible] = useInView();

  return (
    <section ref={ref} className={`cta ${visible ? 'cta--visible' : ''}`}>
      <div className="cta__overlay" />
      <span className="cta__orb cta__orb--1" />
      <span className="cta__orb cta__orb--2" />

      <div className="cta__container container">
        <div className="cta__panel">
          <div className="cta__content">
            <span className="cta__tag">
              <i /> {t('cta.tag')}
            </span>
            <h3 className="cta__title">{t('cta.title')}</h3>
            <p className="cta__text">{t('cta.text')}</p>
          </div>

          <div className="cta__actions">
            <a href="/contact" className="cta__btn">
              {t('cta.quote')} <FiArrowRight />
            </a>
            <a href="/contact" className="cta__btn cta__btn--ghost">
              <FiPhone /> {t('cta.contact')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
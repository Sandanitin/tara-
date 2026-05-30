import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Ramesh Babu',
    location: 'Tirupati',
    dept: 'Urology',
    rating: 5,
    text: 'Dr. Kasi Viswanath Gali treated my kidney stone condition with great precision. The entire team was professional and supportive throughout my treatment. Highly recommended!',
    avatar: 'RB',
    color: 'bg-blue-600',
  },
  {
    id: 2,
    name: 'Sunitha Reddy',
    location: 'Chittoor',
    dept: 'Pediatrics',
    rating: 5,
    text: 'Dr. Pavani Mundluru is an exceptional pediatrician. She took excellent care of my 2-year-old and explained everything clearly. My child recovered quickly thanks to her expertise.',
    avatar: 'SR',
    color: 'bg-pink-600',
  },
  {
    id: 3,
    name: 'Venkata Rao',
    location: 'Tirupati',
    dept: 'General Surgery',
    rating: 5,
    text: 'I had my hernia surgery done at Tara Hospital. The operation was successful and recovery was smooth. The staff was caring and the hospital was very clean. Thank you!',
    avatar: 'VR',
    color: 'bg-teal-600',
  },
  {
    id: 4,
    name: 'Lakshmi Devi',
    location: 'Nellore',
    dept: 'Emergency',
    rating: 5,
    text: 'When my husband had a medical emergency, Tara Hospital responded instantly. The emergency team was quick, calm, and efficient. We are grateful for their 24/7 availability.',
    avatar: 'LD',
    color: 'bg-purple-600',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`}
          viewBox="0 0 20 20" fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref       = useRef(null);
  const inView    = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-medical-gray" ref={ref} aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-magenta-600 bg-magenta-50 px-4 py-1.5 rounded-full mb-4">
            Patient Stories
          </span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-black font-display text-medical-dark mb-4">
            What Our Patients Say
          </h2>
          <p className="text-base text-medical-text max-w-xl mx-auto">
            Real experiences from real patients who trusted Tara Multispeciality Hospital for their health journey.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.55, ease: 'easeOut' }}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-popup transition-shadow duration-300"
              aria-label={`Testimonial from ${t.name}`}
            >
              {/* Quote mark */}
              <div className="text-4xl text-magenta-200 font-serif leading-none mb-3" aria-hidden="true">"</div>

              <p className="text-sm text-medical-text leading-relaxed mb-5 italic">
                {t.text}
              </p>

              {/* Reviewer info */}
              <footer className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <cite className="text-sm font-bold text-medical-dark not-italic">{t.name}</cite>
                    <p className="text-xs text-medical-text-light">{t.location} · {t.dept}</p>
                  </div>
                </div>
                <StarRating rating={t.rating} />
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Overall rating banner */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center bg-white rounded-2xl p-6 shadow-card flex flex-wrap items-center justify-center gap-6"
        >
          <div className="text-center">
            <div className="text-4xl font-black font-display text-medical-dark">4.9</div>
            <StarRating rating={5} />
            <p className="text-xs text-medical-text-light mt-1">Overall Rating</p>
          </div>
          <div className="w-px h-12 bg-gray-200 hidden sm:block"/>
          {[
            { n: '5000+', l: 'Patients Treated' },
            { n: '98%',   l: 'Satisfaction Rate' },
            { n: '10+',   l: 'Years of Service' },
          ].map(({ n, l }) => (
            <div key={l} className="text-center px-4">
              <div className="text-2xl font-black font-display text-magenta-600">{n}</div>
              <p className="text-xs text-medical-text-light mt-0.5">{l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

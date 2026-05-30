import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    id:          'urology',
    icon:        '🫀',
    title:       'Urology',
    description: 'Expert diagnosis and treatment of urinary tract and male reproductive disorders. Led by Dr. Kasi Viswanath Gali.',
    highlights:  ['Kidney Stone Treatment', 'Prostate Care', 'Urinary Disorders', 'Minimally Invasive Surgery'],
    color:       'from-blue-500 to-blue-700',
    bg:          'bg-blue-50',
    border:      'border-blue-100',
    btnId:       'service-book-urology',
  },
  {
    id:          'pediatrics',
    icon:        '👶',
    title:       'Pediatrics',
    description: 'Comprehensive child healthcare from newborns to adolescents. Gentle, compassionate care by Dr. Pavani Mundluru.',
    highlights:  ['Newborn Care', 'Vaccinations', 'Child Development', 'Adolescent Health'],
    color:       'from-pink-500 to-rose-600',
    bg:          'bg-pink-50',
    border:      'border-pink-100',
    btnId:       'service-book-pediatrics',
  },
  {
    id:          'surgery',
    icon:        '🏥',
    title:       'General Surgery',
    description: 'Safe, precise surgical interventions for a wide range of conditions with faster recovery and advanced techniques.',
    highlights:  ['Laparoscopic Surgery', 'Hernia Repair', 'Appendectomy', 'Wound Care'],
    color:       'from-teal-500 to-teal-700',
    bg:          'bg-teal-50',
    border:      'border-teal-100',
    btnId:       'service-book-surgery',
  },
  {
    id:          'medicine',
    icon:        '💊',
    title:       'General Medicine',
    description: 'Holistic medical care for adults covering diagnosis, treatment, and chronic disease management.',
    highlights:  ['Diabetes Management', 'Hypertension', 'Fever & Infections', 'Health Checkups'],
    color:       'from-purple-500 to-violet-700',
    bg:          'bg-purple-50',
    border:      'border-purple-100',
    btnId:       'service-book-medicine',
  },
  {
    id:          'emergency',
    icon:        '🚨',
    title:       'Emergency Care',
    description: '24/7 emergency services with rapid response. Our team is always ready for critical and life-threatening situations.',
    highlights:  ['24/7 Availability', 'Trauma Care', 'Critical Stabilisation', 'Rapid Response'],
    color:       'from-red-500 to-red-700',
    bg:          'bg-red-50',
    border:      'border-red-100',
    btnId:       'service-book-emergency',
  },
];

const cardVariants = {
  hidden:  { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' },
  }),
};

export default function Services({ onBookAppointment }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-24 bg-white" ref={ref} aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-magenta-600 bg-magenta-50 px-4 py-1.5 rounded-full mb-4">
            Our Specialities
          </span>
          <h2 id="services-heading" className="text-3xl sm:text-4xl font-black font-display text-medical-dark mb-4">
            Expert Care Across Every Department
          </h2>
          <p className="text-base text-medical-text max-w-2xl mx-auto leading-relaxed">
            From routine checkups to complex procedures, our experienced specialists
            deliver world-class healthcare with compassion and precision.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className={`
                group relative ${service.bg} ${service.border} border rounded-2xl p-6
                hover:shadow-card hover:-translate-y-1
                transition-all duration-300 cursor-default
                flex flex-col
              `}
              aria-label={`${service.title} department`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-xl shadow-btn mb-4 flex-shrink-0`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold font-display text-medical-dark mb-2">{service.title}</h3>
              <p className="text-sm text-medical-text leading-relaxed mb-4 flex-1">{service.description}</p>

              {/* Highlights */}
              <ul className="space-y-1.5 mb-5">
                {service.highlights.map(h => (
                  <li key={h} className="flex items-center gap-2 text-xs text-medical-text">
                    <span className="w-1.5 h-1.5 rounded-full bg-magenta-500 flex-shrink-0"/>
                    {h}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                id={service.btnId}
                onClick={onBookAppointment}
                className="
                  mt-auto w-full py-3 rounded-xl text-sm font-bold text-white
                  bg-magenta-gradient shadow-magenta
                  hover:opacity-90 active:scale-[0.97]
                  transition-all duration-200
                "
              >
                {service.id === 'urology'   ? 'Book Urology Consultation' :
                 service.id === 'pediatrics'? 'Book Pediatric Consultation' :
                 `Book ${service.title} Appointment`}
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

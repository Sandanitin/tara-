import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const doctors = [
  {
    id:           'dr-kasi',
    name:         'Dr. Kasi Viswanath Gali',
    designation:  'Senior Urologist',
    department:   'Urology',
    qualifications:'MBBS, MS, MCh (Urology)',
    experience:   '10+ Years',
    specialities: ['Kidney Stone Treatment', 'Prostate Disorders', 'Urinary Tract Infections', 'Laparoscopic Urology'],
    available:    'Mon – Sat: 9AM – 6PM',
    emoji:        '👨‍⚕️',
    gradient:     'from-blue-600 to-blue-800',
    accent:       'bg-blue-50 border-blue-100 text-blue-700',
    consultBtnId: 'doctor-consult-kasi',
    bookBtnId:    'doctor-book-kasi',
  },
  {
    id:           'dr-pavani',
    name:         'Dr. Pavani Mundluru',
    designation:  'Consultant Pediatrician',
    department:   'Pediatrics',
    qualifications:'MBBS, MD (Pediatrics)',
    experience:   '8+ Years',
    specialities: ['Newborn & Infant Care', 'Child Vaccinations', 'Growth & Development', 'Adolescent Medicine'],
    available:    'Mon – Sat: 10AM – 7PM',
    emoji:        '👩‍⚕️',
    gradient:     'from-pink-500 to-rose-700',
    accent:       'bg-pink-50 border-pink-100 text-pink-700',
    consultBtnId: 'doctor-consult-pavani',
    bookBtnId:    'doctor-book-pavani',
  },
];

export default function Doctors({ onBookAppointment }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="doctors" className="py-24 bg-medical-gray" ref={ref} aria-labelledby="doctors-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-magenta-600 bg-magenta-50 px-4 py-1.5 rounded-full mb-4">
            Our Specialists
          </span>
          <h2 id="doctors-heading" className="text-3xl sm:text-4xl font-black font-display text-medical-dark mb-4">
            Meet Our Expert Doctors
          </h2>
          <p className="text-base text-medical-text max-w-2xl mx-auto leading-relaxed">
            Highly qualified, experienced specialists dedicated to your health and well-being.
            Each doctor brings years of expertise and genuine care.
          </p>
        </motion.div>

        {/* Doctor cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {doctors.map((doc, i) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: 'easeOut' }}
              className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-popup transition-shadow duration-300"
              aria-label={`${doc.name}, ${doc.designation}`}
            >
              {/* Header gradient */}
              <div className={`bg-gradient-to-r ${doc.gradient} p-6 pb-12 relative`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-white/70 uppercase tracking-widest font-semibold">{doc.department}</p>
                    <h3 className="text-xl font-bold font-display text-white mt-1">{doc.name}</h3>
                    <p className="text-sm text-white/80 mt-0.5">{doc.designation}</p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-4xl shadow-lg border border-white/20 flex-shrink-0">
                    {doc.emoji}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="px-6 pb-6 -mt-6">
                {/* Qual + exp pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${doc.accent}`}>
                    {doc.qualifications}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-600">
                    {doc.experience} Experience
                  </span>
                </div>

                {/* Specialities */}
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-medical-text-light mb-2">Specialities</p>
                  <div className="flex flex-wrap gap-2">
                    {doc.specialities.map(s => (
                      <span key={s} className="text-xs bg-medical-blue-soft text-medical-blue px-2.5 py-1 rounded-lg font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 text-xs text-medical-text mb-5 bg-green-50 border border-green-100 rounded-xl px-3 py-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"/>
                  <span className="font-semibold text-green-700">Available:</span>
                  <span className="text-green-600">{doc.available}</span>
                </div>

                {/* CTA buttons */}
                <div className="flex gap-3">
                  <button
                    id={doc.consultBtnId}
                    onClick={onBookAppointment}
                    className="
                      flex-1 py-3 rounded-xl text-sm font-bold text-white
                      bg-magenta-gradient shadow-magenta
                      hover:opacity-90 active:scale-[0.97]
                      transition-all duration-200
                    "
                  >
                    Consult Doctor
                  </button>
                  <button
                    id={doc.bookBtnId}
                    onClick={onBookAppointment}
                    className="
                      flex-1 py-3 rounded-xl text-sm font-bold text-medical-blue
                      bg-medical-blue-soft border border-medical-blue-mid
                      hover:bg-medical-blue-mid active:scale-[0.97]
                      transition-all duration-200
                    "
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-medical-text-light">
            Not sure which doctor to see?{' '}
            <button
              id="doctors-not-sure-btn"
              onClick={onBookAppointment}
              className="text-magenta-600 font-semibold hover:underline"
            >
              Book an appointment and we'll guide you →
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

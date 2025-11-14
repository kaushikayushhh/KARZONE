import React from 'react'
import testimonials from '../assets/Testimonialdata'
import { testimonialStyles as styles } from '../assets/dummyStyles'
import { FaCar, FaStar, FaQuoteLeft } from 'react-icons/fa'
import { GiSteeringWheel } from 'react-icons/gi'
import { Link } from 'react-router-dom'

const Testimonial = () => {
  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <div className={styles.headerContainer}>
          <div className={styles.badge}>
            <FaCar className={`${styles.quoteIcon} mr-2`} />
            <span className={styles.badgeText}>Customer Experiences</span>
          </div>

          <h1 className={styles.title}>
            Premium <span className={styles.accentText}>Drive</span> Experiences
          </h1>

          <div className={styles.dividerContainer}>
            <div className={styles.dividerLine} />
            <GiSteeringWheel className={`${styles.accentText} mx-4`} size={24} />
            <div className={styles.dividerLine} />
          </div>

          <p className={styles.subtitle}>
            Hear from our satisfied customers who have experienced the thrill of driving with us.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className={styles.grid}>
          {testimonials.map((t, index) => {
            const shape = styles.cardShapes[index % styles.cardShapes.length]
            const IconComponent = styles.icons[index % styles.icons.length]

            return (
              <div
                key={t.id}
                className={styles.card}
                style={{
                  clipPath:
                    'polygon(0% 10%, 10% 0%, 100% 0%, 100% 90%, 90% 100%, 0% 100%)',
                  background:
                    'linear-gradient(145deg, rgba(30,30,40,0.8), rgba(20,20,30,0.8))',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(100,100,120,0.2)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                }}
              >
                <div className={styles.cardContent}>
                  <div className="flex justify-between items-start mb-6">
                    <FaQuoteLeft className={styles.quoteIcon} size={28} />
                    <div className={styles.ratingContainer}>
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${i < t.rating ? styles.accentText : 'text-gray-700'} ${styles.star}`}
                          size={18}
                        />
                      ))}
                    </div>
                  </div>

                  <p className={styles.comment}>"{t.comment}"</p>

                  <div className={styles.carInfo}>
                    <GiSteeringWheel className={styles.carIcon} size={20} />
                    <span className={styles.carText}>{t.car}</span>
                  </div>

                  <div className={styles.authorContainer}>
                    <div className={styles.avatar}>{t.name.charAt(0)}</div>
                    <div className={styles.authorInfo}>
                      <h3 className={styles.authorName}>{t.name}</h3>
                      <p className={styles.authorRole}>{t.role}</p>
                    </div>
                  </div>
                </div>

                {/* ✅ properly closed these elements */}
                <div className={styles.decorativeCorner} />
                <div className={styles.patternIcon}>
                  <IconComponent size={36} />
                </div>
              </div>
            )
          })}
        </div>

        {/* ✅ properly closed testimonial section before stats */}
        <div className={styles.statsContainer}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statValue(styles.statColors.value[0])}>10k+</div>
              <div className={styles.statLabel(styles.statColors.label[0])}>
                Happy Customers
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.statValue(styles.statColors.value[1])}>250+</div>
              <div className={styles.statLabel(styles.statColors.label[1])}>
                Luxury Vehicles
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.statValue(styles.statColors.value[2])}>24/7</div>
              <div className={styles.statLabel(styles.statColors.label[2])}>
                Customer Support
              </div>
            </div>

            <div className={styles.statItem}>
              <div className={styles.statValue(styles.statColors.value[3])}>50+</div>
              <div className={styles.statLabel(styles.statColors.label[3])}>
                Locations
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ CTA and bottom gradient properly placed outside innerContainer */}
      <div className={styles.ctaContainer} >
        <h2 className={styles.ctaTitle}>Ready for your Premium Experience?</h2>
        <p className={styles.ctaText}>
          Join thousands of satisfied customers who have experienced our premium fleet and exceptional services.
        </p>
        <Link to="/cars" className={styles.ctaButton}>
          Book Your Luxury Ride
        </Link>
      </div>

      {/* <div className={styles.bottomGradient} /> */}
    </div>
  )
}

export default Testimonial

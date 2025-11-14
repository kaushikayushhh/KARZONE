import React, { useState } from 'react';
import { contactPageStyles as styles } from "../assets/dummyStyles";
import { FaCalendar, FaCar, FaClock, FaComment, FaEnvelope, FaMapMarkedAlt, FaPhone, FaUser, FaWhatsapp } from 'react-icons/fa';
import { IoIosSend } from 'react-icons/io';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    carType: "",
    message: "",
  });

  const [activeField, setActiveField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFocus = (field) => setActiveField(field);
  const handleBlur = () => setActiveField(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage =
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A` +
      `Phone: ${formData.phone}%0A` +
      `Car Type: ${formData.carType}%0A` +
      `Message: ${formData.message}`;

    window.open(`https://wa.me/+918273986787?text=${whatsappMessage}`, '_blank');
    setFormData({ name: '', email: '', phone: '', carType: '', message: '' });
  };

  return (
    <div className={styles.container}>
      {/* Background Pattern */}
      <div className={styles.diamondPattern}>
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(30deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
            linear-gradient(150deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
            linear-gradient(30deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
            linear-gradient(150deg, rgba(249,115,22,0.08) 12%, transparent 12.5%, transparent 87%, rgba(249,115,22,0.08) 87.5%, rgba(249,115,22,0.08)),
            linear-gradient(60deg, rgba(234,88,12,0.08) 25%, transparent 25.5%, transparent 75%, rgba(234,88,12,0.08) 75%, rgba(234,88,12,0.08)),
            linear-gradient(60deg, rgba(234,88,12,0.08) 25%, transparent 25.5%, transparent 75%, rgba(234,88,12,0.08) 75%, rgba(234,88,12,0.08))`,
          backgroundSize: '80px 140px',
          backgroundPosition: '0 0, 0 0, 40px 70px, 40px 70px, 0 0, 40px 70px'
        }}></div>
      </div>

      <div className={styles.content}>
        {/* Title */}
        <div className={styles.titleContainer}>
          <h1 className={styles.title}>Contact our Team</h1>
          <div className={styles.divider} />
          <p className={styles.subtitle}>
            Have questions about our premium fleet? Our team is ready to assist with your car rental needs.
          </p>
        </div>

        <div className={styles.cardContainer}>
          {/* Info Card */}
          <div className={styles.infoCard}>
            <div className='relative z-10 space-y-5'>
              <h2 className={styles.infoTitle}>
                <FaMapMarkedAlt className={styles.infoIcon} />Our Information
              </h2>

              <div className={styles.infoItemContainer}>
                {[
                  { icon: FaWhatsapp, label: 'WhatsApp', value: '+91 8273986787', color: 'bg-green-900/30' },
                  { icon: FaEnvelope, label: 'Email', value: 'kaushik.ak8171@gmail.com', color: 'bg-orange-900/30' },
                  { icon: FaClock, label: 'Hours', value: 'Mon-Sat: 8AM-8PM', color: 'bg-orange-900/30' },
                ].map((info, i) => (
                  <div key={i} className={styles.infoItem}>
                    <div className={styles.iconContainer(info.color)}>
                      <info.icon className={i === 0 ? "text-green-400 text-lg" : "text-orange-400 text-lg"} />
                    </div>
                    <div>
                      <h3 className={styles.infoLabel}>{info.label}</h3>
                      <p className={styles.infoValue}>
                        {info.value}
                        {i === 2 && <span className='block text-gray-500'>Sunday: 10AM-6PM</span>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}><IoIosSend className={styles.infoIcon} />Send Your Inquiry</h2>
            <p className={styles.formSubtitle}>Fill out the form, we'll get back to you promptly</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGrid}>
                {['name', 'email', 'phone', 'carType'].map((field) => {
                  const icons = { name: FaUser, email: FaEnvelope, phone: FaPhone, carType: FaCar };
                  const placeholders = {
                    name: 'Full Name',
                    email: 'Email Address',
                    phone: 'Phone Number',
                    carType: 'Select Car Type',
                  };

                  return (
                    <div key={field} className={styles.inputContainer}>
                      <div className={styles.inputIcon}>
                        {React.createElement(icons[field])}
                      </div>

                      {field !== 'carType' ? (
                        <input
                          type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                          name={field}
                          value={formData[field]}
                          onChange={handleChange}
                          onFocus={() => handleFocus(field)}
                          onBlur={handleBlur}
                          required
                          placeholder={placeholders[field]}
                          className={styles.input(activeField === field)}
                        />
                      ) : (
                        <select
                          name="carType"
                          value={formData.carType}
                          onChange={handleChange}
                          onFocus={() => handleFocus(field)}
                          onBlur={handleBlur}
                          required
                          className={styles.select(activeField === field)}
                        >
                          <option value="">Select Car Type</option>
                          {['Economy', 'SUV', 'Luxury', 'Van', 'Sports Car', 'Convertible'].map((opt) => (
                            <option value={opt} key={opt}>{opt}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  );
                })}
              </div>


              <div className='relative'>
                <div className={styles.textareaIcon}>
                    <FaComment/>
                </div>
                <textarea name="message" value={formData.message}
                onChange={handleChange}
                onFocus={()=>handleFocus('message')}
                onBlur={handleBlur}
                required rows='3'  placeholder="Tell us about your rental needs..."
                className={styles.textarea(activeField==="message")}
                >
                </textarea>
              </div>
              <button type='submit' className={styles.submitButton}>
                Send Message
                <FaWhatsapp className={styles.whatsappIcon}/>

              </button>
            </form>
          </div>
        </div>
      </div>


      <style>{`
        @keyframes fadeIn { 
          from { opacity:0; transform:translateY(10px);} 
          to { opacity:1; transform:translateY(0);} 
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Contact;

'use client';

export default function GoogleMap() {
  return (
    <div className="w-full h-[400px]">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.576580667675!2d85.3775402!3d24.010724699999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f49da67030846f%3A0x9e3a376696253756!2sParashar%20jyotish%20(Dr.%20D%20Mahto)!5e0!3m2!1sen!2sin!4v1760523604850!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}



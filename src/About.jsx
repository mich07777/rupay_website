const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Who We Are</h2>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-gray-600 mb-6">
            Rupya is a Tamil Nadu-born digital banking platform dedicated to transforming financial experiences across India. From savings to smart loans, we simplify banking for everyone.
          </p>
          <p className="text-lg text-gray-600">
            With advanced technology, inclusive support, and a human-first approach, we bring trust, speed, and accessibility to your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            "100% paperless onboarding",
            "Multilingual customer support",
            "Best-in-class security",
            "100% digital onboarding",
            "Fast, secure, and reliable infrastructure",
            "Designed with India's diverse users in mind"
          ].map((feature, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg text-center">
              <p className="text-gray-700">{feature}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">Our Journey</h3>
          <div className="flex flex-col md:flex-row justify-between items-center max-w-2xl mx-auto">
            <div className="text-center mb-6 md:mb-0">
              <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-800 font-bold text-xl">2022</span>
              </div>
              <p>Rupya was born with a vision to make banking smarter and simpler for Tamil Nadu and beyond.</p>
            </div>
            <div className="text-center mb-6 md:mb-0">
              <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-800 font-bold text-xl">2023</span>
              </div>
              <p>Launched secure digital wallet, smart card services, and paperless personal loans.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-800 font-bold text-xl">2024</span>
              </div>
              <p>Upgraded pan-India, introduced AI-powered expenses tracking & multilingual chatbot.</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">What Our Customers Have To Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Rupya helped me get my first loan approved within hours. I never imagined banking could be this smooth.",
                name: "Suresh",
                location: "Chennai"
              },
              {
                quote: "I manage all my family's expenses using the Rupya Wallet. Love the UI and security!",
                name: "Meena",
                location: "Madurai"
              },
              {
                quote: "Thanks to Rupya, my farm loan process was completely paperless and super fast!",
                name: "Arivazhagan",
                location: "Theni"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="text-4xl text-blue-600 mb-4">"</div>
                <p className="text-gray-600 mb-4">{testimonial.quote}</p>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-gray-500">{testimonial.location}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
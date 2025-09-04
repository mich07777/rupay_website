const Services = () => {
  const services = [
    {
      title: "Secure Banking",
      description: "We ensure all your transactions are encrypted and protected with multi-layered security protocols."
    },
    {
      title: "Smart Cards",
      description: "Get instant access to virtual and physical daily/credit cards with real-time controls."
    },
    {
      title: "Instant Loans",
      description: "Apply and get approved for personal or business loans in minutes, with minimal paperwork."
    },
    {
      title: "Unified Wallet",
      description: "Link all your accounts, cards, and UPI IDs into one secure digital wallet."
    },
    {
      title: "24x7 Customer Care",
      description: "Get dedicated multilingual support anytime, from anywhere via chat, call, or email."
    },
    {
      title: "Smart Expense Tracker",
      description: "Track your spending habits and savings goals automatically through the Rupya app."
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
const WhyChooseRupya = () => {
  const features = [
    {
      title: "Secure Banking",
      description: "Advanced encryption and fraud detection keep your money safe."
    },
    {
      title: "Smart Cards",
      description: "Instant virtual and physical cards for all your needs."
    },
    {
      title: "Easy Loans",
      description: "Get personal loans approved in minutes with low interest rates."
    },
    {
      title: "Digital Wallet",
      description: "Manage all your accounts and payments in one app."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Rupya?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default WhyChooseRupya;
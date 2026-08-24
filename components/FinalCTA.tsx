export default function FinalCTA() {
  return (
    <section className="bg-red-950 py-24 text-center px-4">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Your Health Deserves the Right Care.</h2>
        <p className="text-red-200 text-lg md:text-xl mb-10">
          Connect with our team today and take the next step toward better healthcare.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#appointment" className="w-full sm:w-auto px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full font-semibold transition-colors">
            Book Appointment
          </a>
          <a href="tel:+919876543210" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-red-950 rounded-full font-semibold transition-colors">
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

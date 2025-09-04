export default function CTASection() {
  return (
    <section className="py-20 gradient-bg">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Ready to Transform Your School Management?
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          Join hundreds of schools already using BSR to streamline their operations and improve educational outcomes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-primary-blue px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-lg transition-shadow">
            Start 30-Day Free Trial
          </button>
          <button className="border-2 border-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-blue transition-colors">
            Schedule Demo
          </button>
        </div>
        <div className="mt-8 text-sm text-gray-600">
          No credit card required • Setup in minutes • 24/7 support
        </div>
      </div>
    </section>
  )
}
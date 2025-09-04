import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="gradient-bg pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Complete School Management Made <span className="text-primary-blue">Simple</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Streamline your educational institution with BSR - the comprehensive school management software designed for modern schools in Ghana and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-blue text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-dark-blue transition-colors pulse-animation">
                Start Free Trial
              </button>
              <button className="border-2 border-primary-blue text-primary-blue px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-blue hover:text-white transition-colors">
                Watch Demo
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-xl shadow-2xl p-2">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Students using BSR School Management Software"
                width={800}
                height={320}
                className="w-full h-80 object-cover rounded-lg"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4">
              <div className="flex items-center space-x-2">
                <div className="bg-green-100 rounded-full p-2">
                  <i className="fas fa-check text-green-600"></i>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">500+ Schools</div>
                  <div className="text-sm text-gray-600">Trust BSR</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
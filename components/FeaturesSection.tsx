import Image from 'next/image'

const features = [
  {
    icon: 'fas fa-users',
    title: 'Multi-Role User Accounts',
    description: 'Secure role-based access for Admin, Headmaster, Cashier, and Teacher accounts with customized dashboards and permissions.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'Watch Demo Video',
    linkIcon: 'fas fa-play-circle'
  },
  {
    icon: 'fas fa-calculator',
    title: 'Comprehensive Fees Management',
    description: 'Complete billing system with automated receipts, collection tracking, and detailed accounting reports for financial transparency.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'View Features',
    linkIcon: 'fas fa-external-link-alt'
  },
  {
    icon: 'fas fa-chalkboard-teacher',
    title: 'Smart Class Management',
    description: 'Organize classes, assign teachers, manage timetables, and track attendance with our intuitive class management system.',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'Explore More',
    linkIcon: 'fas fa-arrow-right'
  },
  {
    icon: 'fas fa-user-graduate',
    title: 'Streamlined Admissions',
    description: 'Simplify student enrollment with digital application forms, document management, and automated admission workflows.',
    image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'Learn More',
    linkIcon: 'fas fa-info-circle'
  },
  {
    icon: 'fas fa-clipboard-check',
    title: 'Ghana Education Standards',
    description: 'Built-in assessment tools aligned with Ghana Education Service standards, including continuous assessment and examination management.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'View Demo',
    linkIcon: 'fas fa-play'
  },
  {
    icon: 'fas fa-chart-line',
    title: 'Automated Terminal Reports',
    description: 'Generate professional terminal reports with grades, comments, and progress tracking. Customizable templates for different terms.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    linkText: 'See Examples',
    linkIcon: 'fas fa-file-alt'
  }
]

const additionalFeatures = [
  {
    icon: 'fas fa-calendar-alt',
    title: 'Event Management',
    description: 'School calendar and events'
  },
  {
    icon: 'fas fa-bell',
    title: 'SMS Notifications',
    description: 'Parent-teacher communication'
  },
  {
    icon: 'fas fa-book',
    title: 'Library Management',
    description: 'Book tracking and lending'
  },
  {
    icon: 'fas fa-shield-alt',
    title: 'Data Security',
    description: 'Bank-level encryption'
  }
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features for Every School</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            BSR provides comprehensive tools to manage every aspect of your educational institution efficiently and effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-light-blue rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-2xl text-primary-blue`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={400}
                  height={128}
                  className="w-full h-32 object-cover rounded"
                />
              </div>
              <a href="#" className="text-primary-blue font-semibold hover:text-dark-blue transition-colors">
                {feature.linkText} <i className={`${feature.linkIcon} ml-1`}></i>
              </a>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">And Much More...</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <i className={`${feature.icon} text-3xl text-primary-blue mb-3`}></i>
                <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
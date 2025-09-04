const footerLinks = {
  product: [
    { name: 'Features', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'Demo', href: '#' },
    { name: 'Updates', href: '#' }
  ],
  support: [
    { name: 'Help Center', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'Training', href: '#' },
    { name: 'Documentation', href: '#' }
  ],
  contact: [
    { icon: 'fas fa-envelope', text: 'info@bsr-school.com' },
    { icon: 'fas fa-phone', text: '+233 XX XXX XXXX' },
    { icon: 'fas fa-map-marker-alt', text: 'Kumasi, Ghana' }
  ]
}

const socialLinks = [
  { icon: 'fab fa-facebook-f', href: '#' },
  { icon: 'fab fa-twitter', href: '#' },
  { icon: 'fab fa-linkedin-in', href: '#' }
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold text-primary-blue mb-4">BSR</div>
            <p className="text-gray-400 mb-4">
              Complete school management software designed for modern educational institutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-primary-blue cursor-pointer transition-colors"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.contact.map((contact, index) => (
                <li key={index} className="flex items-center">
                  <i className={`${contact.icon} mr-2`}></i>
                  {contact.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 BSR School Management Software. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
import Link from "next/link"
import { Phone, MapPin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-lg">A</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Ascon Enterprises</h3>
                <p className="text-sm opacity-90">Trusted Building Materials Supplier since 2017</p>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-4">
              Your trusted partner for all building materials including cement, rods, dust, and Kota stones. Authorized
              dealer of UltraTech and Bulland Power Cement.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Shop No. 8-C, Purwa jugal kishor road, Metro Plaza, Meerut-250002</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4" />
                <span>0121-4340662</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4" />
                <span>asconent879@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-90 hover:opacity-100 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="opacity-90 hover:opacity-100 transition-opacity">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

            {/* Locations */}
          <div>
                <h4 className="font-semibold mb-4">Our Locations</h4>
                <ul className="space-y-2 text-sm">
                    <li className="opacity-90">Meerut</li>
                    <li className="opacity-90">Baghpat</li>
                    <li className="opacity-90">Baraut</li>
                    <li className="opacity-90">Noida</li>
                    <li className="opacity-90">Gurugram</li>
                    <li className="opacity-90">Saharanpur</li>
                    <li className="opacity-90">Bijnor</li>
                    <li className="opacity-90">Sambhal(Amroha)</li>
                    <li className="opacity-90">Dehradun</li>
                    <li className="opacity-90">Roorkee</li>
                    <li className="opacity-90">Laksar</li>
                    <li className="opacity-90">Kotdwar</li>
                    <li className="opacity-90">Muzzafarnagar</li>
                </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Our Products</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-90">UltraTech Cement</li>
              <li className="opacity-90">Bulland Power Cement</li>
              <li className="opacity-90">ACC Cement</li>
              <li className="opacity-90">Birla Cement</li>
              <li className="opacity-90">Kota Stones</li>
              <li className="opacity-90">Construction Dust</li>
              <li className="opacity-90">Bricks</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-90">© 2024 Ascon Enterprises. All rights reserved. | Established 2017</p>
        </div>
      </div>
    </footer>
  )
}

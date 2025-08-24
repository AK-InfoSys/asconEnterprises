"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <div>
                <h1 className="font-bold text-lg text-foreground">Ascon Enterprises</h1>
                <p className="text-xs text-muted-foreground">Since 2017</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-secondary transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-foreground hover:text-secondary transition-colors">
              About Us
            </Link>
            <Link href="/products" className="text-foreground hover:text-secondary transition-colors">
              Products
            </Link>
            <Link href="/contact" className="text-foreground hover:text-secondary transition-colors">
              Contact Us
            </Link>
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4" />
              <span className="font-medium">0121-4340662</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card border-t border-border">
              <Link
                href="/"
                className="block px-3 py-2 text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/products"
                className="block px-3 py-2 text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
              <div className="px-3 py-2 flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4" />
                <span className="font-medium">0121-4340662</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

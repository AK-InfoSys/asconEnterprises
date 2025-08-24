import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, CheckCircle, Building2, Truck, Award, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-muted to-background py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('/construction-site-materials.png')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Badge variant="secondary" className="px-3 py-1">
                  Established 2017
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  8+ Years Experience
                </Badge>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">Ascon Enterprises</h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-8 font-serif">
                Trusted Building Materials Supplier since 2017
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We supply premium quality <span className="font-medium">cement, Kota stones, and all types of construction materials</span>,
                  ensuring strength and durability in every project. As an
                  <span className="font-medium">authorized dealer of UltraTech, Bulland Power Cement, and Roongta Udhyog Kota Stone in UP</span>,
                  we take pride in being a <span className="font-medium">recognized government supplier</span>,
                  delivering materials for <span className="font-medium">government projects as well as private construction needs</span>.
                  <br /><br />
                  <span className="italic">From homes to highways, we build the foundation of trust.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/products">
                    View Products
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <img
                src="/modern-construction-warehouse.png"
                alt="Ascon Enterprises building materials warehouse"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">8+</div>
                <div className="text-sm">Years of Trust</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authorized Dealers Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Authorized Dealer</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <div className="flex items-center space-x-4 p-6 bg-background rounded-lg shadow-md">
              <Award className="w-12 h-12 text-secondary" />
              <div className="text-left">
                <h3 className="font-bold text-xl">UltraTech Cement</h3>
                <p className="text-muted-foreground">Premium Quality Cement</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-background rounded-lg shadow-md">
              <Award className="w-12 h-12 text-secondary" />
              <div className="text-left">
                <h3 className="font-bold text-xl">Bulland Power Cement</h3>
                <p className="text-muted-foreground">Trusted Construction Partner</p>
              </div>
            </div>
              <div className="flex items-center space-x-4 p-6 bg-background rounded-lg shadow-md">
                  <Award className="w-12 h-12 text-secondary" />
                  <div className="text-left">
                      <h3 className="font-bold text-xl">Roongta Udhyog</h3>
                      <p className="text-muted-foreground">Premium Quality Kota Stone</p>
                  </div>
              </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Choose Ascon Enterprises?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide premium quality building materials with reliable service and competitive pricing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Building2 className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
                <p className="text-muted-foreground text-sm">
                  Only the finest building materials from trusted manufacturers
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Truck className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground text-sm">
                  Quick and reliable delivery across UP and surrounding areas
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <CheckCircle className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">8+ Years Experience</h3>
                <p className="text-muted-foreground text-sm">
                  Established in 2017 with proven track record of excellence
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Trusted by Builders</h3>
                <p className="text-muted-foreground text-sm">
                  Preferred supplier for government & private contractors and construction professionals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Start Your Construction Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with us for competitive pricing and reliable delivery of all your building materials
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90"
            >
              <Link href="/contact">Get Quote Now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-lg px-8 text-secondary-foreground hover:bg-secondary-foreground/10"
            >
              <Link href="tel:0121-4340662">Call: 0121-4340662</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

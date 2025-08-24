import {Navigation} from "@/components/navigation"
import {Footer} from "@/components/footer"
import {Card, CardContent} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"
import {Button} from "@/components/ui/button"
import Link from "next/link"
import {Award, CheckCircle, Target, Heart, Handshake} from "lucide-react"

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            <Navigation/>

            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-muted to-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <Badge variant="secondary" className="mb-4 px-4 py-2">
                            About Ascon Enterprises
                        </Badge>
                        <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Building Trust Since
                            2017</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            With over 8 years of dedicated service, Ascon Enterprises has established itself as Meerut's
                            most trusted
                            supplier of premium building materials, serving contractors, builders, and construction
                            professionals.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Story */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Story</h2>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Founded in 2017, Ascon Enterprises began with a simple mission: to provide the
                                    construction industry
                                    in Meerut with reliable access to premium quality building materials. What started
                                    as a small venture
                                    has grown into one of the region's most trusted suppliers.
                                </p>
                                <p>
                                    Over the past 8 years, we have built strong relationships with leading manufacturers
                                    and have become
                                    the authorized dealer for renowned brands like UltraTech Cement and Bulland Power
                                    Cement. Our
                                    commitment to quality and customer satisfaction has made us the preferred choice for
                                    builders and
                                    contractors.
                                </p>
                                <p>
                                    Today, we continue to serve the construction community with the same dedication and
                                    integrity that
                                    founded our company, ensuring every project gets the materials it deserves.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="/company-establishment-story.png"
                                alt="Ascon Enterprises company establishment and growth"
                                className="rounded-lg shadow-xl"
                            />
                            <div
                                className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground p-6 rounded-lg shadow-lg">
                                <div className="text-center">
                                    <div className="text-3xl font-bold">2017</div>
                                    <div className="text-sm">Established</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Stats */}
            <section className="py-16 bg-card">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary mb-2">8+</div>
                            <div className="text-muted-foreground">Years of Experience</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary mb-2">500+</div>
                            <div className="text-muted-foreground">Projects Completed</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary mb-2">3</div>
                            <div className="text-muted-foreground">Authorized Dealerships</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary mb-2">2</div>
                            <div className="text-muted-foreground">Authorized Retailerships</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary mb-2">100%</div>
                            <div className="text-muted-foreground">Customer Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Authorized Partnerships */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Authorized
                            Partnerships</h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            We are proud to be the authorized dealer for industry-leading cement manufacturers, ensuring
                            our customers
                            receive only genuine, premium quality products.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <Card className="p-8 text-center">
                            <CardContent className="pt-6">
                                <Award className="w-16 h-16 text-secondary mx-auto mb-6"/>
                                <h3 className="text-2xl font-bold mb-4">UltraTech Cement</h3>
                                <p className="text-muted-foreground mb-6">
                                    As an authorized dealer of UltraTech Cement, we provide access to India's largest
                                    cement company's
                                    premium products, known for their superior strength and durability.
                                </p>
                                <Badge variant="secondary">Authorized Dealer</Badge>
                            </CardContent>
                        </Card>

                        <Card className="p-8 text-center">
                            <CardContent className="pt-6">
                                <Award className="w-16 h-16 text-secondary mx-auto mb-6"/>
                                <h3 className="text-2xl font-bold mb-4">Bulland Power Cement</h3>
                                <p className="text-muted-foreground mb-6">
                                    Our partnership with Bulland Power Cement allows us to offer high-quality cement
                                    solutions that meet
                                    the demanding requirements of modern construction projects.
                                </p>
                                <Badge variant="secondary">Authorized Dealer</Badge>
                            </CardContent>
                        </Card>

                        <Card className="p-8 text-center">
                            <CardContent className="pt-6">
                                <Award className="w-16 h-16 text-secondary mx-auto mb-6"/>
                                <h3 className="text-2xl font-bold mb-4">Roongta Udhyog Kota stone</h3>
                                <p className="text-muted-foreground mb-6">
                                    As an authorized dealer of Roongta Udhyog Kota stone, we provide access to India's largest
                                    Kota Stone company's
                                    premium products, known for their superior strength and durability.
                                </p>
                                <Badge variant="secondary">Authorized Dealer</Badge>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-muted">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Core Values</h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            These principles guide everything we do and define who we are as a company
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <CheckCircle className="w-12 h-12 text-secondary mx-auto mb-4"/>
                                <h3 className="font-semibold text-lg mb-2">Quality First</h3>
                                <p className="text-muted-foreground text-sm">
                                    We never compromise on quality, ensuring every product meets the highest standards
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <Handshake className="w-12 h-12 text-secondary mx-auto mb-4"/>
                                <h3 className="font-semibold text-lg mb-2">Trust & Reliability</h3>
                                <p className="text-muted-foreground text-sm">
                                    Building lasting relationships through consistent, dependable service
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <Heart className="w-12 h-12 text-secondary mx-auto mb-4"/>
                                <h3 className="font-semibold text-lg mb-2">Customer Focus</h3>
                                <p className="text-muted-foreground text-sm">
                                    Your success is our success - we're committed to your project's completion
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <Target className="w-12 h-12 text-secondary mx-auto mb-4"/>
                                <h3 className="font-semibold text-lg mb-2">Excellence</h3>
                                <p className="text-muted-foreground text-sm">
                                    Continuously improving our services to exceed customer expectations
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <img
                                src="/construction-team-professionals.png"
                                alt="Ascon Enterprises professional team"
                                className="rounded-lg shadow-xl"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Experienced
                                Team</h2>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Behind Ascon Enterprises is a dedicated team of construction material experts who
                                    understand the
                                    unique requirements of every project. Our team combines years of industry experience
                                    with deep product
                                    knowledge to provide you with the best solutions.
                                </p>
                                <p>
                                    From helping you select the right materials to ensuring timely delivery, our
                                    professionals are
                                    committed to supporting your construction goals every step of the way.
                                </p>
                            </div>
                            <div className="mt-8">
                                <Button asChild size="lg">
                                    <Link href="/contact">Meet Our Team</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-secondary text-secondary-foreground">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Work with Us?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Experience the Ascon Enterprises difference - quality materials, reliable service, and
                        competitive pricing
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90"
                        >
                            <Link href="/products">View Our Products</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="ghost"
                            className="text-lg px-8 text-secondary-foreground hover:bg-secondary-foreground/10"
                        >
                            <Link href="/contact">Get in Touch</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    )
}

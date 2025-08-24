import {Navigation} from "@/components/navigation"
import {Footer} from "@/components/footer"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"
import {Button} from "@/components/ui/button"
import Link from "next/link"
import {Award, MessageCircle, CheckCircle} from "lucide-react"

const products = [
    {
        id: 1,
        name: "UltraTech Cement",
        category: "Cement",
        description:
            "Premium quality cement from India's largest cement manufacturer. Perfect for all construction needs with superior strength and durability.",
        image: "/Ultratech-Logo.png",
        features: ["High Strength", "Quick Setting", "Weather Resistant"],
        isAuthorized: true,
    },
    {
        id: 2,
        name: "Bulland Power Cement",
        category: "Cement",
        description:
            "High-performance cement designed for modern construction requirements. Excellent for residential and commercial projects.",
        image: "/DSC00049.JPG",
        features: ["Superior Quality", "Cost Effective", "Reliable Performance"],
        isAuthorized: true,
    },
    {
        id: 3,
        name: "ACC Cement",
        category: "Cement",
        description:
            "High-performance cement designed for modern construction requirements. Excellent for residential and commercial projects.",
        image: "/ACC-Logo.jpeg",
        features: ["Superior Quality", "Cost Effective", "Reliable Performance"],
        isAuthorized: true,
    },
    {
        id: 4,
        name: "Birla Cement",
        category: "Cement",
        description:
            "High-performance cement designed for modern construction requirements. Excellent for residential and commercial projects.",
        image: "/main-banner2.jpg",
        features: ["Superior Quality", "Cost Effective", "Reliable Performance"],
        isAuthorized: true,
    },
    {
        id: 5,
        name: "Kota Stones",
        category: "Stones",
        description:
            "Premium quality Kota stones perfect for flooring, wall cladding, and decorative applications. Available in various sizes and finishes.",
        image: "/kota.jpeg",
        features: ["Natural Beauty", "Durable", "Non-Slip Surface"],
        isAuthorized: true,
    },
    {
        id: 6,
        name: "Granular Sub-Base(GSB)",
        category: "GSB",
        description:
            "High-grade TMT steel bars with excellent tensile strength. Available in various sizes for different construction requirements.",
        image: "/gsb.jpeg",
        features: ["Load Distribution", "Drainage", "Stability"],
        isAuthorized: false,
    },
    {
        id: 7,
        name: "Construction Dust",
        category: "Aggregates",
        description:
            "High-quality construction dust for concrete mixing, plastering, and other construction applications. Properly graded and clean.",
        image: "/dust.jpeg",
        features: ["Clean & Graded", "Consistent Quality", "Multiple Grades"],
        isAuthorized: false,
    },
    {
        id: 8,
        name: "Red Bricks",
        category: "Bricks",
        description:
            "Traditional red clay bricks manufactured to standard specifications. Ideal for wall construction and structural applications.",
        image: "/redBrick.jpeg",
        features: ["Standard Size", "High Compressive Strength", "Weather Resistant"],
        isAuthorized: false,
    },
    {
        id: 9,
        name: "Fly Ash Bricks",
        category: "Bricks",
        description:
            "Eco-friendly fly ash bricks with excellent thermal insulation properties. Lightweight and cost-effective building solution.",
        image: "/flyAshBrick.jpeg",
        features: ["Eco-Friendly", "Lightweight", "Thermal Insulation"],
        isAuthorized: false,
    },
    {
        id: 10,
        name: "Concrete Blocks",
        category: "Blocks",
        description:
            "Precast concrete blocks for fast and efficient construction. Available in various sizes and strengths.",
        image: "/concrete.jpeg",
        features: ["Fast Construction", "Uniform Size", "High Strength"],
        isAuthorized: false,
    },
]

const categories = ["All", "Cement", "GSB", "Stones", "Aggregates", "Bricks", "Blocks"]

export default function ProductsPage() {
    return (
        <div className="min-h-screen">
            <Navigation/>

            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-muted to-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <Badge variant="secondary" className="mb-4 px-4 py-2">
                            Our Products & Services
                        </Badge>
                        <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Premium Building
                            Materials</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            Discover our comprehensive range of high-quality building materials, from authorized cement
                            brands to
                            premium stones and steel. Everything you need for your construction project.
                        </p>
                    </div>
                </div>
            </section>

            {/* Authorized Dealers Highlight */}
            <section className="py-16 bg-card">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-foreground mb-4">Authorized Dealer Status</h2>
                        <p className="text-muted-foreground">
                            We are proud authorized dealers for premium cement brands, ensuring authenticity and quality
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                        <div className="flex items-center space-x-3 p-4 bg-background rounded-lg shadow-sm">
                            <Award className="w-8 h-8 text-secondary"/>
                            <div>
                                <h3 className="font-semibold">UltraTech Cement</h3>
                                <p className="text-sm text-muted-foreground">Authorized Dealer</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 p-4 bg-background rounded-lg shadow-sm">
                            <Award className="w-8 h-8 text-secondary"/>
                            <div>
                                <h3 className="font-semibold">Bulland Power Cement</h3>
                                <p className="text-sm text-muted-foreground">Authorized Dealer</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 p-4 bg-background rounded-lg shadow-sm">
                            <Award className="w-8 h-8 text-secondary"/>
                            <div>
                                <h3 className="font-semibold">Kota Stone</h3>
                                <p className="text-sm text-muted-foreground">Authorized Dealer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Product Range</h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            From cement to stones to bricks - we have everything you need for your construction project
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                                <CardHeader className="p-0">
                                    <div className="relative">
                                        <img
                                            src={product.image || "/placeholder.svg"}
                                            alt={product.name}
                                            className="w-full h-48 object-cover rounded-t-lg"
                                        />
                                        {product.isAuthorized && (
                                            <Badge
                                                className="absolute top-3 right-3 bg-secondary text-secondary-foreground">
                                                <Award className="w-3 h-3 mr-1"/>
                                                Authorized
                                            </Badge>
                                        )}
                                        <Badge variant="outline" className="absolute top-3 left-3 bg-background">
                                            {product.category}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{product.description}</p>

                                    <div className="space-y-3 mb-4">
                                        {product.features.map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2 text-sm">
                                                <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0"/>
                                                <span className="text-muted-foreground">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Button asChild className="w-full" size="sm">
                                        <Link href="/contact">
                                            <MessageCircle className="w-4 h-4 mr-2"/>
                                            Enquire Now
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-muted">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Services</h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Beyond supplying materials, we provide comprehensive services to support your construction
                            needs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div
                                    className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle className="w-8 h-8 text-secondary"/>
                                </div>
                                <h3 className="font-semibold text-lg mb-3">Quality Assurance</h3>
                                <p className="text-muted-foreground text-sm">
                                    Every product undergoes strict quality checks to ensure it meets industry standards
                                    and your project
                                    requirements.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div
                                    className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MessageCircle className="w-8 h-8 text-secondary"/>
                                </div>
                                <h3 className="font-semibold text-lg mb-3">Expert Consultation</h3>
                                <p className="text-muted-foreground text-sm">
                                    Our experienced team provides technical guidance to help you choose the right
                                    materials for your
                                    specific needs.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div
                                    className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Award className="w-8 h-8 text-secondary"/>
                                </div>
                                <h3 className="font-semibold text-lg mb-3">Timely Delivery</h3>
                                <p className="text-muted-foreground text-sm">
                                    Reliable delivery services across Meerut and surrounding areas to keep your
                                    construction schedule on
                                    track.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-secondary text-secondary-foreground">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need Help Choosing Materials?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Our experts are here to help you select the right materials for your project. Get personalized
                        recommendations and competitive pricing.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90"
                        >
                            <Link href="/contact">Get Expert Advice</Link>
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

            <Footer/>
        </div>
    )
}

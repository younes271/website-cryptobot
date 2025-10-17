import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { 
  Download, 
  Shield, 
  Zap, 
  TrendingUp, 
  Scan, 
  MousePointerClick,
  Check,
  ChevronDown
} from "lucide-react";
import dashboardMain from "@/assets/dashboard-main.webp";
import dashboardScanner from "@/assets/dashboard-scanner.png";
import dashboardBuyOrder from "@/assets/dashboard-buy-order.png";
import dashboardLimitBuy from "@/assets/dashboard-limit-buy.png";
import dashboardSellOrder from "@/assets/dashboard-sell-order.png";
import dashboardStopLimit from "@/assets/dashboard-stop-limit.png";
import dashboardSettings from "@/assets/dashboard-settings.png";
import dashboardSignals from "@/assets/dashboard-signals.png";
import dashboardAutoTpsl from "@/assets/dashboard-auto-tpsl.png";
import dashboardAutotrade from "@/assets/dashboard-autotrade.png";

// Contact Form Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message sent successfully!",
          description: result.message,
        });
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        // Handle validation errors
        if (result.errors && Array.isArray(result.errors)) {
          const newErrors: {[key: string]: string} = {};
          result.errors.forEach((error: any) => {
            newErrors[error.path] = error.msg;
          });
          setErrors(newErrors);
          
          toast({
            title: "Validation Error",
            description: "Please check the form fields and try again.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Error",
            description: result.message || "Failed to send message. Please try again.",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">Name or psudo name</label>
        <Input 
          id="name" 
          name="name" 
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Your name" 
          required 
          className={errors.name ? "border-red-500 focus:border-red-500" : ""}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
        <Input 
          id="email" 
          name="email" 
          type="email" 
          value={formData.email}
          onChange={handleInputChange}
          placeholder="your.email@example.com" 
          required 
          className={errors.email ? "border-red-500 focus:border-red-500" : ""}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message
          <span className="text-sm text-muted-foreground ml-2">
            ({formData.message.length}/1000 characters, minimum 10)
          </span>
        </label>
        <Textarea 
          id="message" 
          name="message" 
          value={formData.message}
          onChange={handleInputChange}
          placeholder="How can we help you? (minimum 10 characters)" 
          rows={5} 
          required 
          className={errors.message ? "border-red-500 focus:border-red-500" : ""}
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
        )}
        {formData.message.length > 0 && formData.message.length < 10 && (
          <p className="text-amber-500 text-sm mt-1">
            Please enter at least 10 characters ({10 - formData.message.length} more needed)
          </p>
        )}
      </div>
      
      <Button 
        type="submit" 
        className="w-full bg-primary hover:bg-primary/90" 
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
};

const Index = () => {
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [activePreview, setActivePreview] = useState(0);

  const dashboardPreviews = [
    { src: dashboardMain, alt: "Main Dashboard - Live Status & Balance" },
    { src: dashboardScanner, alt: "Token Scanner - AI Market Analysis" },
    { src: dashboardSignals, alt: "Signal Monitoring - Real-Time Alerts" },
    { src: dashboardBuyOrder, alt: "Market Buy Order - Quick Trading" },
    { src: dashboardLimitBuy, alt: "Limit Buy Order - Strategic Orders" },
    { src: dashboardSellOrder, alt: "Sell Order - Profit Taking" },
    { src: dashboardStopLimit, alt: "Stop Limit Orders - Risk Management" },
    { src: dashboardAutoTpsl, alt: "Auto TP/SL - Automated Protection" },
    { src: dashboardAutotrade, alt: "AutoTrade - Full Automation" },
    { src: dashboardSettings, alt: "Settings - Exchange Configuration" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* HEADER / NAVIGATION */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHeaderSticky ? "bg-background/95 backdrop-blur-sm shadow-md" : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">Crypoto Bot</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection("features")} className="hover:text-primary transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection("how-it-works")} className="hover:text-primary transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection("pricing")} className="hover:text-primary transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection("faq")} className="hover:text-primary transition-colors">
                FAQ
              </button>
              <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">
                Contact
              </button>
              <Button onClick={() => scrollToSection("download")} className="bg-primary hover:bg-primary/90">
                Download
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => scrollToSection("download")}>
              <Download className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Trade Smarter.<br />Automate with Crypoto Bot.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in">
            AI token scanning + real-time trading signals for KuCoin
          </p>
          <div className="animate-fade-in">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
              onClick={() => scrollToSection("download")}
            >
              <Download className="mr-2 h-5 w-5" />
              Download for Windows
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span>Local execution</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span>One-device login</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-primary" />
              <span>Your API keys stay safe</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Features</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Scan className="w-12 h-12 text-primary mb-4" />
                <CardTitle>AI Token Scanner</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  24/7 market scanning to discover new tokens and hidden gems automatically
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="w-12 h-12 text-primary mb-4" />
                <CardTitle>Real-Time Signals</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Instant alerts for buy, sell, stop-loss, and take-profit opportunities
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <MousePointerClick className="w-12 h-12 text-primary mb-4" />
                <CardTitle>Manual Order Execution</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Full control with manual trading options for experienced traders
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-primary mb-4" />
                <CardTitle>KuCoin Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Seamlessly works with KuCoin - the only supported exchange for now
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Download Crypoto Bot</h3>
              <p className="text-muted-foreground">Get the Windows desktop app and install it on your computer</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect KuCoin Account</h3>
              <p className="text-muted-foreground">Securely link your KuCoin account with API credentials</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Trading Automatically</h3>
              <p className="text-muted-foreground">Let AI scan tokens and receive real-time trading signals</p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREENSHOT / MOCKUP */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Dashboard Preview</h2>
          
          <div className="space-y-8">
            {/* Main Preview */}
            <Card className="overflow-hidden">
              <img 
                src={dashboardPreviews[activePreview].src} 
                alt={dashboardPreviews[activePreview].alt}
                className="w-full h-auto"
              />
            </Card>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-5 gap-3">
              {dashboardPreviews.map((preview, index) => (
                <button
                  key={index}
                  onClick={() => setActivePreview(index)}
                  className={`relative overflow-hidden rounded-lg border-2 transition-all hover:scale-105 ${
                    activePreview === index 
                      ? 'border-primary shadow-lg' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={preview.src} 
                    alt={preview.alt}
                    className="w-full h-auto"
                  />
                </button>
              ))}
            </div>

            {/* Preview Description */}
            <p className="text-center text-lg text-muted-foreground">
              {dashboardPreviews[activePreview].alt}
            </p>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Choose Your Tier</h2>
          <p className="text-xl text-center text-muted-foreground mb-16">From Beginner to Elite Trader 💎</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* FREE TIER */}
            <Card className="relative">
              <CardHeader>
                <div className="text-4xl mb-2">🆓</div>
                <CardTitle className="text-3xl">FREE</CardTitle>
                <div className="text-3xl font-bold mt-2">0.00 USDT<span className="text-lg text-muted-foreground">/mo</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📊</span>
                    <span>Dashboard: ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🔔</span>
                    <span>Signals/mo: 10</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧭</span>
                    <span>Token Scanner: 1</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📝</span>
                    <span>Manual Orders: 5</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧾</span>
                    <span>Trades History: ✅</span>
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-sm">🛒</span>
                    <span>Buy/Limit: —</span>
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-sm">💸</span>
                    <span>Sell: —</span>
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-sm">⛔</span>
                    <span>Stop-Limit: —</span>
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-sm">🎯</span>
                    <span>Auto TP/SL: —</span>
                  </li>
                  <li className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-sm">🤖</span>
                    <span>Auto Trade: —</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* PRO TIER */}
            <Card className="relative border-primary shadow-lg scale-105">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-bl-lg">
                POPULAR
              </div>
              <CardHeader>
                <div className="text-4xl mb-2">⭐</div>
                <CardTitle className="text-3xl">PRO</CardTitle>
                <div className="text-3xl font-bold mt-2">19.99 USDT<span className="text-lg text-muted-foreground">/mo</span></div>
                <CardDescription className="text-sm">14.99 USDT/mo annual | 19.99 USDT/mo monthly</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📊</span>
                    <span>Dashboard: ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🔔</span>
                    <span>Signals/mo: 100</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧭</span>
                    <span>Token Scanner: 50</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📝</span>
                    <span>Manual Orders: 15</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧾</span>
                    <span>Trades History: ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🛒</span>
                    <span>Buy/Limit: 50</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">💸</span>
                    <span>Sell: 25</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">⛔</span>
                    <span>Stop-Limit: 25</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🎯</span>
                    <span>Auto TP/SL: 20</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🤖</span>
                    <span>Auto Trade: 10</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* ELITE TIER */}
            <Card className="relative">
              <CardHeader>
                <div className="text-4xl mb-2">🚀</div>
                <CardTitle className="text-3xl">ELITE</CardTitle>
                <div className="text-3xl font-bold mt-2">59.99 USDT<span className="text-lg text-muted-foreground">/mo</span></div>
                <CardDescription className="text-sm">44.99 USDT/mo annual | 59.99 USDT/mo monthly</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📊</span>
                    <span>Dashboard: ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🔔</span>
                    <span>Signals/mo: 300</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧭</span>
                    <span>Token Scanner: 150</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">📝</span>
                    <span>Manual Orders: 45</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🧾</span>
                    <span>Trades History: ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🛒</span>
                    <span>Buy/Limit: 150</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">💸</span>
                    <span>Sell: 75</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">⛔</span>
                    <span>Stop-Limit: 75</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🎯</span>
                    <span>Auto TP/SL: 60</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm">🤖</span>
                    <span>Auto Trade: 30</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <p className="text-center text-muted-foreground mt-8">
            👉 All tiers include AI Token Scanner, real-time signals, and secure authentication. Upgrade inside the app.
          </p>
        </div>
      </section>

      {/* DOWNLOAD SECTION */}
      <section id="download" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Start Trading?</h2>
          <p className="text-xl text-muted-foreground mb-8">Download Crypoto Bot for Windows and begin your automated trading journey</p>
          
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
            onClick={() => window.open('https://mega.nz/file/aZtxQSTR#lPTfm7L-mraBShB3n-UIeQYHO2yrLGT5JQrBklbrgco', '_blank')}
          >
            <Download className="mr-2 h-6 w-6" />
            Download for Windows
          </Button>
          
          <p className="text-sm text-muted-foreground mt-4">Other platforms coming soon 🚧</p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is the Token Scanner?</AccordionTrigger>
              <AccordionContent>
                A tool that scans the crypto market 24/7 to find new tokens and hidden gems 🚀
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>What are Trading Signals?</AccordionTrigger>
              <AccordionContent>
                Alerts that tell you when to buy, sell, stop-loss, or take profit 📈
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>How many scans do I get?</AccordionTrigger>
              <AccordionContent>
                Free = 5/day, Pro = 50/day, Elite = 150/day 🔍
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>How many signals do I get?</AccordionTrigger>
              <AccordionContent>
                Free = 10/day, Pro = 100/day, Elite = 300/day ⚡ (resets at 00:00 European time)
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>Is my account secure?</AccordionTrigger>
              <AccordionContent>
                Yes, we use encryption, email verification, and one-device login 🔒
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
              <AccordionContent>
                crypto 💳
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger>Where do I get help?</AccordionTrigger>
              <AccordionContent>
                ask in this Discord 💬
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Contact Us</h2>
          
          <Card>
            <CardContent className="pt-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-4 border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-primary mb-2">Crypoto Bot</div>
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Crypoto Bot. All rights reserved.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Docs</a>
              <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            </div>
          </div>
          
          <div className="mt-8 text-center text-xs text-muted-foreground">
            Not financial advice. KuCoin only. Windows only.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

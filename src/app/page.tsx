"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "About",
          id: "about",
        },
      ]}
      brandName="TechLaunch"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="TechLaunch"
      description="Revolutionizing the way you build, scale, and manage your software products. Our platform integrates seamless automation and advanced analytics in one powerful package."
      buttons={[
        {
          text: "Start Free Trial",
          href: "#contact",
        },
        {
          text: "View Demo",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-african-american-entrepreneur-analyzing-company-profit_482257-20207.jpg"
      mediaAnimation="slide-up"
      imageAlt="software dashboard ui"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Rapid Deployment",
          label: "Deploy fast",
          items: [
            "Automated CI/CD pipelines",
            "One-click deployment",
            "Global CDN infrastructure",
          ],
        },
        {
          id: "f2",
          title: "Advanced Analytics",
          label: "Analyze deep",
          items: [
            "Real-time metric tracking",
            "Custom reporting tools",
            "Predictive data insights",
          ],
        },
        {
          id: "f3",
          title: "Secure Infrastructure",
          label: "Stay secure",
          items: [
            "End-to-end encryption",
            "Compliance ready",
            "Threat protection systems",
          ],
        },
      ]}
      title="Built for Innovation"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Automation Pro",
          price: "$99",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/man-switching-bulbs-using-voice-command-tablet_482257-8730.jpg",
        },
        {
          id: "p2",
          name: "Data Analytics",
          price: "$149",
          variant: "Enterprise",
          imageSrc: "http://img.b2bpic.net/free-photo/manager-watches-tablet-with-greenscreen_482257-76577.jpg",
        },
        {
          id: "p3",
          name: "Integrations API",
          price: "$79",
          variant: "Core",
          imageSrc: "http://img.b2bpic.net/free-photo/contemporary-apartment-with-minimalist-home-office-design_482257-124354.jpg",
        },
        {
          id: "p4",
          name: "Cloud Storage",
          price: "$49",
          variant: "Standard",
          imageSrc: "http://img.b2bpic.net/free-photo/saas-concept-collage_23-2149399288.jpg",
        },
        {
          id: "p5",
          name: "Project Flow",
          price: "$119",
          variant: "Team",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-patterned-glass-texture_53876-125872.jpg",
        },
        {
          id: "p6",
          name: "Security Suite",
          price: "$199",
          variant: "Advanced",
          imageSrc: "http://img.b2bpic.net/free-photo/desktop-pc-wooden-desk-showcases-infographics-client-reach-data_482257-126353.jpg",
        },
      ]}
      title="Core Modules"
      description="Powerful tools to accelerate your development workflow."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Story"
      title="Innovating the Digital Future"
      description="TechLaunch was founded on the belief that software development should be accessible, efficient, and secure for teams of all sizes."
      subdescription="We empower developers with tools that simplify complexity, allowing you to focus on building great products."
      icon={Shield}
      imageSrc="http://img.b2bpic.net/free-photo/two-worried-young-business-men-looking-laptop_171337-7311.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$49/mo",
          subtitle: "Perfect for individuals",
          features: [
            "Core features",
            "Community support",
            "1 project limit",
          ],
          buttons: [
            {
              text: "Select Basic",
            },
          ],
        },
        {
          id: "pro",
          badge: "Popular",
          price: "$149/mo",
          subtitle: "Great for growing teams",
          features: [
            "All core features",
            "Priority support",
            "10 projects limit",
            "Analytics dashboard",
          ],
          buttons: [
            {
              text: "Select Pro",
            },
          ],
        },
        {
          id: "enterprise",
          badge: "Custom",
          price: "$499/mo",
          subtitle: "For large organizations",
          features: [
            "All features",
            "24/7 dedicated support",
            "Unlimited projects",
            "Custom compliance",
          ],
          buttons: [
            {
              text: "Select Enterprise",
            },
          ],
        },
      ]}
      title="Flexible Plans"
      description="Choose the perfect plan for your business growth needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="TechLaunch transformed our deployment workflow, reducing overhead by 60%. It is hands-down the best platform we have ever used."
      rating={5}
      author="Sarah Jenkins, CTO at Innovate"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman-looking-camera_74855-4120.jpg",
          alt: "Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16435.jpg",
          alt: "Michael",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-man-developing-photos_23-2149893918.jpg",
          alt: "Elena",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-handsome-businessman-posing-with-arms-folded_74855-1985.jpg",
          alt: "David",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-man-with-notepad_1301-1749.jpg",
          alt: "Maria",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Can I cancel my plan anytime?",
          content: "Yes, you can cancel your subscription whenever you need to.",
        },
        {
          id: "q2",
          title: "Is there a free trial available?",
          content: "We offer a 14-day free trial on all professional plans.",
        },
        {
          id: "q3",
          title: "Do you offer enterprise support?",
          content: "Yes, our enterprise plan includes 24/7 dedicated support.",
        },
      ]}
      sideTitle="Questions? Answered."
      sideDescription="Need more information? Check our common questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contact us"
      title="Ready to scale?"
      description="Get in touch today and start your journey towards efficient software management."
      buttons={[
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 TechLaunch Inc."
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

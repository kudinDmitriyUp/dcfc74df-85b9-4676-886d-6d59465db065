"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroGlobeOverlay from '@/components/sections/hero/HeroGlobeOverlay';
import AboutPhoneTimeline from '@/components/sections/about/AboutPhoneTimeline';
import ProductCardFive from '@/components/sections/product/ProductCardFive';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseSocial from '@/components/sections/footer/FooterBaseSocial';
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function CafePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="large"
      background="dotGrid"
      cardStyle="neon-glow"
      primaryButtonStyle="neon-glow-border"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Virnava Cafe"
          button={{
            text: "Reserve Now",
            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroGlobeOverlay
          title="Taste Authentic Ukrainian Coffee"
          description="Locally roasted, personally crafted. Experience warmth, tradition, and exceptional coffee in the heart of Kyiv."
          tag="Virnava Cafe"
          buttons={[
            {
              text: "Explore Menu",
              href: "#products"
            },
            {
              text: "Visit Us",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutPhoneTimeline
          title="Our Story"
          description="Founded in 2018, Virnava Cafe celebrates Ukrainian coffee heritage through carefully selected beans and traditional brewing methods. Every cup tells a story of local passion and community."
          tag="About Us"
          textboxLayout="default"
          phoneOne={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549633066-ey13uelt.jpg",
            imageAlt: "Small local coffeeshop scene"
          }}
          phoneTwo={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549630217-4vo1sdil.jpg",
            imageAlt: "Artisan coffee preparation"
          }}
          useInvertedBackground="noInvert"
          buttons={[
            {
              text: "Learn More",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFive
          title="Featured Selection"
          description="Our most loved coffee blends handpicked for authentic flavor"
          tag="Menu"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549630217-4vo1sdil.jpg",
              imageAlt: "Rich espresso blend",
              button: {
                text: "Order Now",
                id: "order-1"
              }
            },
            {
              id: "2",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549631233-2ogg2kjc.jpg",
              imageAlt: "Creamy cappuccino",
              button: {
                text: "Order Now",
                id: "order-2"
              }
            },
            {
              id: "3",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549632193-brpsgtrn.jpg",
              imageAlt: "Traditional Ukrainian preparation",
              button: {
                text: "Order Now",
                id: "order-3"
              }
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="What Our Guests Say"
          description="Join hundreds of satisfied coffee lovers who call Virnava their favorite place"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Oksana Kovalenko",
              role: "Regular Customer",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549633753-4li48868.jpg",
              imageAlt: "Happy customer at cafe"
            },
            {
              id: "2",
              name: "Andrii Shevchenko",
              role: "Coffee Enthusiast",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549634852-9gsxxclj.jpg",
              imageAlt: "Professional woman drinking coffee"
            },
            {
              id: "3",
              name: "Maria Pavlenko",
              role: "Freelancer",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549635693-8g6188dz.jpg",
              imageAlt: "Young professional at coffeeshop"
            },
            {
              id: "4",
              name: "Viktor Bondarenko",
              role: "Local Artist",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1765549636686-qkpoxp41.jpg",
              imageAlt: "Friends enjoying coffee together"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about Virnava Cafe"
          textPosition="left"
          useInvertedBackground="noInvert"
          faqs={[
            {
              id: "1",
              title: "What makes your coffee special?",
              content: "We source our beans directly from Ukrainian coffee farmers and roast them daily. Each blend is crafted to highlight the unique flavors of our region while maintaining traditional Ukrainian coffee culture."
            },
            {
              id: "2",
              title: "What are your opening hours?",
              content: "We are open Monday to Friday from 7 AM to 8 PM, Saturday from 9 AM to 9 PM, and Sunday from 10 AM to 7 PM. We're closed on major holidays."
            },
            {
              id: "3",
              title: "Do you offer WiFi?",
              content: "Yes, free high-speed WiFi is available for all our guests. Perfect for remote work, studying, or catching up with friends."
            },
            {
              id: "4",
              title: "Can I reserve a table?",
              content: "Absolutely! For groups of 4 or more, we recommend making a reservation. You can call us or fill out the contact form on our website."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          title="Join Our Coffee Community"
          description="Subscribe for exclusive offers, new blends, and special events. We promise authentic coffee updates, not spam."
          useInvertedBackground="noInvert"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your inbox. Unsubscribe anytime. See our privacy policy."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseSocial
          logoText="Virnava Cafe"
          description="Authentic Ukrainian coffee crafted with passion. A local refuge for coffee lovers in Kyiv."
          copyrightText="© 2025 Virnava Cafe. All rights reserved."
          columns={[
            {
              title: "Cafe",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Menu",
                  href: "products"
                },
                {
                  label: "Hours & Location",
                  href: "contact"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Contact Us",
                  href: "contact"
                },
                {
                  label: "Reservations",
                  href: "contact"
                },
                {
                  label: "Wholesale Orders",
                  href: "contact"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Instagram,
              href: "https://instagram.com",
              ariaLabel: "Instagram"
            },
            {
              icon: Facebook,
              href: "https://facebook.com",
              ariaLabel: "Facebook"
            },
            {
              icon: MessageCircle,
              href: "https://telegram.org",
              ariaLabel: "Telegram"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
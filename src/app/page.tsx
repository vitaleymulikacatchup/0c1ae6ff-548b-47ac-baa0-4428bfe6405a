"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Building, DollarSign, HelpCircle, Mail, Quote, Sparkles, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="SaaSify"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit 
          title="Scale Your Business with Smart SaaS Solutions"
          description="Streamline operations, boost productivity, and drive growth with our comprehensive platform designed for modern businesses."
          tag="New Platform"
          tagIcon={Sparkles}
          buttons={[
            { text: "Start Free Trial", href: "https://app.saasify.com/signup" },
            { text: "View Demo", href: "https://demo.saasify.com" }
          ]}
          imageSrc="https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="SaaS platform dashboard"
          imagePosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree 
          title="Powerful Features for Modern Teams"
          description="Everything you need to manage, analyze, and grow your business in one integrated platform."
          tag="Features"
          tagIcon={Zap}
          features={[
            {
              id: "01",
              title: "Advanced Analytics",
              description: "Get deep insights into your business performance with real-time analytics and customizable dashboards.",
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Analytics dashboard"
            },
            {
              id: "02",
              title: "Enterprise Security",
              description: "Bank-level security with end-to-end encryption, SSO integration, and compliance certifications.",
              imageSrc: "https://images.pexels.com/photos/5475786/pexels-photo-5475786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Security features"
            },
            {
              id: "03",
              title: "Seamless Integrations",
              description: "Connect with 200+ popular tools and services through our robust API and native integrations.",
              imageSrc: "https://images.pexels.com/photos/123335/pexels-photo-123335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Integration connections"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree 
          title="Trusted by Industry Leaders"
          description="See what our customers have to say about their experience with our platform."
          tag="Testimonials"
          tagIcon={Quote}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              handle: "@sarahjohnson",
              testimonial: "SaaSify transformed our workflow completely. We've seen a 40% increase in productivity since implementing their platform.",
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@mchen_tech",
              testimonial: "The analytics features are incredible. We can now make data-driven decisions faster than ever before.",
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              handle: "@emilyrodriguez",
              testimonial: "Best investment we made this year. The ROI was evident within the first month of using SaaSify.",
              imageSrc: "https://images.pexels.com/photos/15640962/pexels-photo-15640962.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@davidkim_pm",
              testimonial: "The integrations work seamlessly. It's like having all our tools work together for the first time.",
              imageSrc: "https://images.pexels.com/photos/5716031/pexels-photo-5716031.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne 
          title="Choose Your Perfect Plan"
          description="Flexible pricing options designed to grow with your business needs."
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "starter",
              badge: "Perfect for Teams",
              badgeIcon: Users,
              price: "$29/month",
              subtitle: "Ideal for small to medium teams",
              features: [
                "Up to 10 team members",
                "Basic analytics dashboard",
                "5GB cloud storage",
                "Email support",
                "Core integrations"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "$79/month",
              subtitle: "Everything for growing businesses",
              features: [
                "Up to 50 team members",
                "Advanced analytics & reporting",
                "50GB cloud storage",
                "Priority support",
                "All integrations included",
                "Custom workflows"
              ]
            },
            {
              id: "enterprise",
              badge: "Enterprise Ready",
              badgeIcon: Building,
              price: "$199/month",
              subtitle: "For large organizations",
              features: [
                "Unlimited team members",
                "Enterprise analytics suite",
                "500GB cloud storage",
                "24/7 dedicated support",
                "Custom integrations",
                "Advanced security features",
                "White-label options"
              ]
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble 
          title="Frequently Asked Questions"
          description="Find answers to common questions about our platform and services."
          tag="Support"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "What is included in the free trial?",
              content: "Our 14-day free trial includes full access to all Professional plan features, including advanced analytics, priority support, and all integrations. No credit card required."
            },
            {
              id: "2",
              title: "Can I change my plan anytime?",
              content: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate the billing accordingly."
            },
            {
              id: "3",
              title: "What integrations are available?",
              content: "We offer 200+ integrations including Slack, Salesforce, HubSpot, Google Workspace, Microsoft 365, Shopify, and many more. Check our integrations page for the complete list."
            },
            {
              id: "4",
              title: "Is my data secure?",
              content: "Absolutely. We use bank-level encryption, SOC 2 compliance, and regular security audits. Your data is stored in secure data centers with 99.9% uptime guarantee."
            },
            {
              id: "5",
              title: "Do you offer custom solutions?",
              content: "Yes, our Enterprise plan includes custom integrations, white-labeling options, and dedicated account management. Contact our sales team for tailored solutions."
            },
            {
              id: "6",
              title: "What kind of support do you provide?",
              content: "We offer email support for all plans, priority support for Professional users, and 24/7 dedicated support for Enterprise customers. Plus comprehensive documentation and video tutorials."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter 
          tag="Get Started"
          tagIcon={Mail}
          title="Ready to Transform Your Business?"
          description="Join thousands of companies already using SaaSify to streamline their operations and boost productivity."
          inputPlaceholder="Enter your work email"
          buttonText="Start Free Trial"
          termsText="By signing up, you agree to our Terms of Service and Privacy Policy. No credit card required."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal 
          columns={[
            {
              title: "Product",
              items: [
                { label: "Features", href: "features" },
                { label: "Integrations", href: "https://saasify.com/integrations" },
                { label: "Pricing", href: "pricing" },
                { label: "API", href: "https://docs.saasify.com/api" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "https://saasify.com/about" },
                { label: "Careers", href: "https://saasify.com/careers" },
                { label: "Contact", href: "contact" },
                { label: "Blog", href: "https://blog.saasify.com" }
              ]
            },
            {
              title: "Resources",
              items: [
                { label: "Help Center", href: "https://help.saasify.com" },
                { label: "Documentation", href: "https://docs.saasify.com" },
                { label: "System Status", href: "https://status.saasify.com" },
                { label: "Security", href: "https://saasify.com/security" }
              ]
            }
          ]}
          copyrightText="© 2025 SaaSify. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
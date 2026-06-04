"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Pizza, Tv, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Menu",
          id: "#menu-highlights",
        },
        {
          name: "Sports Bar",
          id: "#sports-gallery",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/pepperoni-pizza-design-vector_53876-82193.jpg"
      logoAlt="Boston's Pizza Logo"
      brandName="Boston's Pizza"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Playa del Carmen’s Favorite Pizza & Sports Bar Experience"
      description="Enjoy handcrafted pizzas, signature cocktails, live sports, and unforgettable moments with family and friends."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/funny-brunette-girl-yellow-sweater-eating-pizza-restaurant_627829-7933.jpg",
          imageAlt: "Lively Sports Bar Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-view-delicious-homemade-vegan-pizza-stained-white-surface-with-free-space_179666-42657.jpg",
          imageAlt: "Delicious Pepperoni Pizza",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-men-drinking-beer_23-2148872456.jpg",
          imageAlt: "Friends Enjoying Drinks",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tortillas-tasty-mexican-food_23-2147740801.jpg",
          imageAlt: "Crispy Chicken Wings",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/miami-bayside-landscape_23-2151636382.jpg",
          imageAlt: "Outdoor Terrace Seating",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-green-cocktail-table_140725-1303.jpg",
          imageAlt: "Bartender Making Cocktails",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-baking-delicious-pizza_23-2150235781.jpg",
          imageAlt: "Chef Preparing Pizza",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-friends-taking-selfies-with-smartphone_482257-130632.jpg",
          imageAlt: "People Watching Football",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/funny-little-girl-eating-cheese-pizza-lunch-close-up_169016-10946.jpg",
          imageAlt: "Family Enjoying Pizza",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-hamburger-french-fries-wood-black-background-with-decorations_176474-3865.jpg",
          imageAlt: "Gourmet Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/table-set-dinning-table_1339-6420.jpg",
          imageAlt: "Modern Restaurant Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/people-drinking-cocktails_23-2150168924.jpg",
          imageAlt: "Group Socializing with Drinks",
        },
      ]}
      tag="★★★★★ 4.4 Rating | 5,400+ Reviews | Open Until Midnight"
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Call Now",
          href: "tel:+529841227755",
        },
        {
          text: "Order Online",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-correcting-grammar-mistakes_23-2150171372.jpg",
          alt: "Happy customer Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/world-health-day-celebration-with-nutritious-food_23-2151359001.jpg",
          alt: "Smiling customer Michael",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-emotional-curly-haired-girl-grins-expresses-positive-emotions-closes-eyes-from-laughter-wears-green-sweater-feels-upbeat-isolated-pink-wall-radiates-happiness_273609-42628.jpg",
          alt: "Satisfied patron Emily",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-smiling-confident-standing-park_839833-8957.jpg",
          alt: "Reviewer David K",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-girls-looking-camera-selfie_23-2148238327.jpg",
          alt: "Family guest Laura",
        },
      ]}
      avatarText="Loved by over 5,400 happy customers!"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/badges-tasty-pizzas-pack_23-2147566153.jpg",
          alt: "Best Pizza",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/pack-refreshing-beers-linear-style_23-2147565750.jpg",
          alt: "Coldest Beer",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/sports-icons-set-vector_1057-6945.jpg",
          alt: "Live Sports",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/collection-different-types-food-chalk-style_23-2147775210.jpg",
          alt: "Family Fun",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/restaurant-logo-template_23-2150528980.jpg",
          alt: "Great Vibes",
        },
      ]}
    />
  </div>

  <div id="why-choose" data-section="why-choose">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          icon: Pizza,
          title: "Great Food",
          description: "Fresh pizzas, juicy burgers, crispy wings, and authentic Mexican favorites crafted with passion and quality ingredients.",
        },
        {
          icon: Tv,
          title: "Sports & Entertainment",
          description: "Catch every game live! Experience the thrill of your favorite teams on large HD screens with an electric atmosphere.",
        },
        {
          icon: Users,
          title: "Family Friendly",
          description: "Perfect for all ages, our welcoming environment is ideal for family dinners, celebrations, and memorable gatherings.",
        },
      ]}
      title="Why Choose Boston’s Pizza?"
      description="More than just a restaurant, we are a destination for great food, exciting sports, and family fun."
    />
  </div>

  <div id="menu-highlights" data-section="menu-highlights">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Pizzas",
          price: "From $200 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-strawberry-pie_23-2148858421.jpg",
          imageAlt: "Signature Pizzas",
        },
        {
          id: "p2",
          name: "Chicken Wings",
          price: "From $180 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-table-with-fried-chicken-plates-fizzy-drinks_23-2148646668.jpg",
          imageAlt: "Chicken Wings",
        },
        {
          id: "p3",
          name: "Gourmet Burgers",
          price: "From $220 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-gourmet-cheeseburger-rustic-wooden-table-generated-by-ai_188544-25131.jpg",
          imageAlt: "Gourmet Burgers",
        },
        {
          id: "p4",
          name: "Signature Cocktails",
          price: "From $150 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/green-blue-cocktail-table_140725-32.jpg",
          imageAlt: "Signature Cocktails",
        },
        {
          id: "p5",
          name: "Delicious Desserts",
          price: "From $100 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/brownie-with-chocolate-sauce-powdered-sugar_140725-7776.jpg",
          imageAlt: "Delicious Desserts",
        },
        {
          id: "p6",
          name: "Shareable Appetizers",
          price: "From $160 MXN",
          imageSrc: "http://img.b2bpic.net/free-photo/guacamole_23-2148024721.jpg",
          imageAlt: "Shareable Appetizers",
        },
      ]}
      title="Featured Menu Highlights"
      description="Explore our crowd-pleasing specialties, from signature pizzas to gourmet burgers and refreshing cocktails."
      buttons={[
        {
          text: "View Full Menu",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="sports-gallery" data-section="sports-gallery">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "Live Games",
          title: "Watch Every Match",
          description: "Never miss a moment with our large screens and immersive sound.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-watching-match-waiting-goal_329181-16805.jpg",
          imageAlt: "People watching sports game on big screen at bar",
        },
        {
          id: "m2",
          value: "Happy Hour",
          title: "Great Deals Daily",
          description: "Enjoy special discounts on drinks and appetizers during happy hour.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-young-smiling-couple-enjoy-their-drinks-making-cheers-camera-matcha-latte-berry-lemonade-cocktails-party-toned-bright-colors_291049-597.jpg",
          imageAlt: "Colorful refreshing cocktail",
        },
        {
          id: "m3",
          value: "Terrace Vibes",
          title: "Outdoor Seating",
          description: "Enjoy the Playa del Carmen breeze on our spacious outdoor terrace.",
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-tables_1162-181.jpg",
          imageAlt: "Outdoor terrace restaurant",
        },
        {
          id: "m4",
          value: "Delicious Food",
          title: "Gourmet Flavors",
          description: "Savor handcrafted dishes that perfectly complement the lively ambiance.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tortilla-with-meat-vegetables_23-2148750444.jpg",
          imageAlt: "Freshly cooked gourmet burger",
        },
        {
          id: "m5",
          value: "Family Fun",
          title: "All Ages Welcome",
          description: "A fantastic spot for families to enjoy great food and entertainment.",
          imageSrc: "http://img.b2bpic.net/free-photo/life-after-covid-freedom-concept_23-2149068470.jpg",
          imageAlt: "Kids enjoying pizza in a family restaurant",
        },
        {
          id: "m6",
          value: "Modern Design",
          title: "Stylish Interiors",
          description: "Dine in comfort with our contemporary and inviting restaurant decor.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-hall-with-male-silhouette-standing-stairway_181624-36676.jpg",
          imageAlt: "Modern restaurant interior",
        },
      ]}
      title="Your Game Day Destination & Photo Gallery"
      description="Immerse yourself in the vibrant atmosphere of Boston's Pizza, where every moment is a celebration. Explore our dynamic sports bar and capture unforgettable memories in our gallery."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@sarah_foodie",
          testimonial: "Boston's Pizza is my go-to for game nights! The atmosphere is electric, and the pizza is truly the best in Playa del Carmen. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-waiter-showing-thumbs-up-symbol-front-camera_482257-115403.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "t2",
          name: "Michael C.",
          handle: "@mike_travels",
          testimonial: "As a tourist, I was looking for a spot with good food and a lively vibe – Boston's Pizza delivered! Excellent service and their cocktails are top-notch.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/customer-experience-creative-collage_23-2149371195.jpg",
          imageAlt: "Michael C.",
        },
        {
          id: "t3",
          name: "Emily R.",
          handle: "@emily_pdc",
          testimonial: "Finally found my favorite pizza place! The crust is perfect, toppings are fresh, and it's super family-friendly. My kids love it here!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-people-table_23-2149213367.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "t4",
          name: "David K.",
          handle: "@davidk_sports",
          testimonial: "This is *the* place to watch sports in Playa del Carmen. Big screens, cold beers, and incredible wings. Always a great time with friends.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/co-working-people-working-together_23-2149328293.jpg",
          imageAlt: "David K.",
        },
        {
          id: "t5",
          name: "Laura S.",
          handle: "@laura_family",
          testimonial: "We held our family gathering here, and it was perfect! The staff was amazing, and everyone found something they loved on the menu. A true gem.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-joyful-young-blonde-female-white-sweater-giving-back-ride-yo-her-adorable-baby-daughter-spending-winter-december-day-home-laughing-bonding-entertaining-themselves_343059-4435.jpg",
          imageAlt: "Laura S.",
        },
        {
          id: "t6",
          name: "Carlos M.",
          handle: "@carlos_foodie",
          testimonial: "The best pizza I've had outside of Italy! Seriously, the flavors are authentic, and the ambiance is unmatched. A must-visit in Playa del Carmen.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/football-fan-celebrating-couch_23-2147824835.jpg",
          imageAlt: "Carlos M.",
        },
      ]}
      showRating={true}
      title="What Our Guests Say"
      description="With over 5,400 reviews and a 4.4-star average, our guests love the Boston's Pizza experience!"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you accept reservations?",
          content: "Yes, we highly recommend making a reservation, especially for large groups or during peak hours and game days. Please call us directly to book your table.",
        },
        {
          id: "q2",
          title: "Do you show live sports?",
          content: "Absolutely! We are Playa del Carmen's premier sports bar, featuring multiple large screens showing all major local and international sports events. Check our schedule for specific games.",
        },
        {
          id: "q3",
          title: "Is outdoor seating available?",
          content: "Yes, we have a beautiful outdoor terrace where you can enjoy your meal and drinks in the refreshing Playa del Carmen atmosphere.",
        },
        {
          id: "q4",
          title: "Do you offer takeout?",
          content: "Yes, all our menu items are available for takeout. You can call ahead to place your order for pick-up.",
        },
        {
          id: "q5",
          title: "Do you offer delivery?",
          content: "We partner with local delivery services. Please check our 'Order Online' button for options and availability in your area.",
        },
        {
          id: "q6",
          title: "Are families welcome?",
          content: "Definitely! We pride ourselves on being a family-friendly restaurant with a menu that caters to all ages and a welcoming atmosphere for everyone.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our restaurant, services, and special offerings."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="final-cta" data-section="final-cta">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "5,400+ Reviews",
        "4.4 Stars",
        "Open Daily until Midnight",
      ]}
      title="Ready for Great Food, Cold Drinks, and Every Big Game?"
      description="Join us at Boston's Pizza Playa del Carmen for an unforgettable experience. Your table is waiting!"
      buttons={[
        {
          text: "Call Now",
          href: "tel:+529841227755",
        },
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/dir/?api=1&destination=Boston%27s+Pizza+Playa+del+Carmen",
        },
        {
          text: "Order Online",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Contact Us & Make a Reservation"
      description="Ready for the best pizza and sports experience in Playa del Carmen? Call us directly at +52 984 122 7755 for immediate service and reservations. We're located at Av. Constituyentes esquina con Av. 115, Ejidal, 77723 Playa del Carmen, Quintana Roo, México. Open daily until 12:00 AM."
      inputPlaceholder="Your Email Address (for newsletter)"
      buttonText="Join Newsletter"
      termsText="By joining our newsletter, you agree to receive promotional emails from Boston's Pizza. You can unsubscribe at any time."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      logoSrc="http://img.b2bpic.net/free-vector/hand-drawn-pizzeria-vintage-logo_23-2150177086.jpg"
      logoAlt="Boston's Pizza Logo"
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Menu",
              href: "#menu-highlights",
            },
            {
              label: "Sports Bar",
              href: "#sports-gallery",
            },
          ],
        },
        {
          items: [
            {
              label: "About Us",
              href: "#why-choose",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Reservations",
              href: "tel:+529841227755",
            },
            {
              label: "Get Directions",
              href: "https://www.google.com/maps/dir/?api=1&destination=Boston%27s+Pizza+Playa+del+Carmen",
            },
          ],
        },
        {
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
      logoText="Boston's Pizza Playa del Carmen"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

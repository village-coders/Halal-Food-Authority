import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Helmet, HelmetProvider } from "react-helmet-async";

import Home from "./pages/Home";
import "./App.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageSeo from "./components/PageSeo";

// Lazy-loaded routes for optimal Core Web Vitals (smaller initial JS bundle)
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CertificationProcedure = lazy(() => import("./pages/CertificationProcedure"));
const TerminationProcedure = lazy(() => import("./pages/TerminationProcedure"));
const FeePolicy = lazy(() => import("./pages/FeePolicy"));
const ComplaintsCommittee = lazy(() => import("./pages/ComplaintsCommittee"));
const ProvisionForUseOfHfaLogo = lazy(() => import("./pages/ProvisionForUseOfHfaLogo"));
const HfaImpartialityPolicy = lazy(() => import("./pages/HfaImpartialityPolicy"));
const HfaQualityPolicy = lazy(() => import("./pages/HfaQualityPolicy"));
const CoperateAndFinanceGovernment = lazy(() => import("./pages/CoperateAndFinanceGovernment"));
const ComplaintsAndAppealsProcedure = lazy(() => import("./pages/ComplaintsAndAppealsProcedure"));
const FoodSamplingAndAnalysisPolicy = lazy(() => import("./pages/FoodSamplingAndAnalysisPolicy"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const Contact = lazy(() => import("./pages/Contact"));
const HFAEventPlanning2025 = lazy(() => import("./pages/HFAEventPlanning2025"));
const HFAWebinar2020 = lazy(() => import("./pages/HFAWebinar2020"));
const HFAUleemahMeeting2019 = lazy(() => import("./pages/HFAUleemahMeeting2019"));
const FindMoreHalalFoodAuthority = lazy(() => import("./pages/FindMoreHalalFoodAuthority"));
const FoodAndBeverages = lazy(() => import("./pages/FoodAndBeverages"));
const Cosmetics = lazy(() => import("./pages/Cosmetics"));
const Pharmaceuticals = lazy(() => import("./pages/Pharmaceuticals"));
const Ingredients = lazy(() => import("./pages/Ingredients"));
const AdditivesAndAromas = lazy(() => import("./pages/AdditivesAndAromas"));
const PackagingMaterials = lazy(() => import("./pages/PackagingMaterials"));
const UKParliamentDebateOnBanning = lazy(() => import("./pages/UKParliamentDebateOnBanning"));
const OurClients = lazy(() => import("./pages/OurClients"));
const ExportingYourProductsToIndonesia = lazy(() => import("./pages/ExportingYourProductsToIndonesia"));
const Events = lazy(() => import("./pages/Events"));
const HHIC2019 = lazy(() => import("./pages/hhic2019"));
const HHIC2018 = lazy(() => import("./pages/hhic2018"));
const HHIC2017 = lazy(() => import("./pages/hhic2017"));
const HHIC2016 = lazy(() => import("./pages/hhic2016"));
const HHIC2015 = lazy(() => import("./pages/hhic2015"));
const MuslimExpo = lazy(() => import("./pages/MuslimLifestyleExpo"));
const NotFound = lazy(() => import("./pages/NotFound"));

const SUPPORTED_LANGUAGES = ["en", "fr", "de", "es", "it"];

const GLOBAL_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://halalfoodauthority.com/#organization",
      name: "Halal Food Authority",
      alternateName: "HFA",
      url: "https://halalfoodauthority.com",
      foundingDate: "1994",
      areaServed: "Worldwide",
      logo: {
        "@type": "ImageObject",
        url: "https://halalfoodauthority.com/favicon.png",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Unit 15, Linen House, 253 Kilburn Lane, Queen's Park",
        addressLocality: "London",
        postalCode: "W10 4BQ",
        addressCountry: "GB",
      },
      sameAs: [
        "https://www.facebook.com/HalalFoodAuthorityUK",
        "https://x.com/hfa_uk",
        "https://www.instagram.com/halalfoodauthority_uk/",
        "https://www.linkedin.com/company/halal-food-authority-limited",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+44-20-8446-7127",
        email: "info@halalfoodauthority.com",
        contactType: "customer service",
        availableLanguage: ["English", "French", "German", "Spanish", "Italian"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://halalfoodauthority.com/#website",
      url: "https://halalfoodauthority.com",
      name: "Halal Food Authority",
      publisher: { "@id": "https://halalfoodauthority.com/#organization" },
      inLanguage: SUPPORTED_LANGUAGES,
    },
  ],
};

/**
 * Walks the browser's ordered language preference list (navigator.languages)
 * and returns the first one that the site supports, defaulting to 'en'.
 */
function detectLanguage() {
  const preferred = navigator.languages ?? [navigator.language ?? "en"];
  for (const lang of preferred) {
    const code = lang.split("-")[0].toLowerCase();
    if (SUPPORTED_LANGUAGES.includes(code)) return code;
  }
  return "en";
}

function App() {
  const detectedLang = detectLanguage();

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <GlobalSeo />
        <Routes>
          {/* Redirect root to browser language */}
          <Route path="/" element={<Navigate to={`/${detectedLang}`} replace />} />

          {/* All routes prefixed with language */}
          <Route path="/:lng/*" element={<MainContent />} />

          {/* Catch-all: preserve path and prepend detected language */}
          <Route path="*" element={<SmartRedirect />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

function SmartRedirect() {
  const location = useLocation();
  const pathname = location.pathname;

  const firstSegment = pathname.split("/")[1];
  if (SUPPORTED_LANGUAGES.includes(firstSegment)) {
    return <Navigate to={pathname + location.search} replace />;
  }

  const lang = detectLanguage();
  const destination = `/${lang}${pathname === "/" ? "" : pathname}${location.search}`;
  return <Navigate to={destination} replace />;
}

function GlobalSeo() {
  return (
    <Helmet>
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="apple-touch-icon" href="/favicon.png" />
      <meta name="theme-color" content="#2A5C3D" />
      <script type="application/ld+json">
        {JSON.stringify(GLOBAL_STRUCTURED_DATA)}
      </script>
    </Helmet>
  );
}

function MainContent() {
  const { lng } = useParams();
  const { i18n } = useTranslation();

  // Sync i18n with URL language
  useEffect(() => {
    if (!lng || !SUPPORTED_LANGUAGES.includes(lng)) {
      const targetLang = detectLanguage();
      const currentPath = window.location.pathname;
      const currentSearch = window.location.search;
      const targetPath = `/${targetLang}${currentPath === "/" ? "" : currentPath}${currentSearch}`;
      window.location.replace(targetPath);
      return;
    }

    if (i18n.language !== lng) {
      i18n.changeLanguage(lng);
    }
  }, [lng, i18n]);

  // Set <html lang="...">
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      <NavBar />
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<><PageSeo pageKey="home" /><Home /></>} />

          {/* About Page */}
          <Route path="/about" element={<><PageSeo pageKey="about" pageType="AboutPage" /><AboutPage /></>} />
          <Route path="/about/" element={<><PageSeo pageKey="about" pageType="AboutPage" /><AboutPage /></>} />

          {/* Certification Pages */}
          <Route path="/certification/procedure" element={<><PageSeo pageKey="certificationProcedure" /><CertificationProcedure /></>} />
          <Route path="/certification/procedure/" element={<><PageSeo pageKey="certificationProcedure" /><CertificationProcedure /></>} />

          <Route path="/certification/termination" element={<><PageSeo pageKey="terminationProcedure" /><TerminationProcedure /></>} />
          <Route path="/certification/termination/" element={<><PageSeo pageKey="terminationProcedure" /><TerminationProcedure /></>} />

          {/* Policies */}
          <Route path="/fee-policy" element={<><PageSeo pageKey="feePolicy" /><FeePolicy /></>} />
          <Route path="/fee-policy/" element={<><PageSeo pageKey="feePolicy" /><FeePolicy /></>} />

          <Route path="/complaints-committee" element={<><PageSeo pageKey="complaintsCommittee" /><ComplaintsCommittee /></>} />
          <Route path="/complaints-committee/" element={<><PageSeo pageKey="complaintsCommittee" /><ComplaintsCommittee /></>} />

          <Route path="/provisions-for-the-use-of-hfa-logo" element={<><PageSeo pageKey="hfaLogoProvisions" /><ProvisionForUseOfHfaLogo /></>} />
          <Route path="/provisions-for-the-use-of-hfa-logo/" element={<><PageSeo pageKey="hfaLogoProvisions" /><ProvisionForUseOfHfaLogo /></>} />

          <Route path="/hfa-impartiality-policy" element={<><PageSeo pageKey="impartialityPolicy" /><HfaImpartialityPolicy /></>} />
          <Route path="/hfa-impartiality-policy/" element={<><PageSeo pageKey="impartialityPolicy" /><HfaImpartialityPolicy /></>} />

          <Route path="/hfa-quality-policy" element={<><PageSeo pageKey="qualityPolicy" /><HfaQualityPolicy /></>} />
          <Route path="/hfa-quality-policy/" element={<><PageSeo pageKey="qualityPolicy" /><HfaQualityPolicy /></>} />

          <Route path="/hfa-corporate-and-financial-governance" element={<><PageSeo pageKey="corporateGovernance" /><CoperateAndFinanceGovernment /></>} />
          <Route path="/hfa-corporate-and-financial-governance/" element={<><PageSeo pageKey="corporateGovernance" /><CoperateAndFinanceGovernment /></>} />

          <Route path="/hfa-complaints-appeals-procedure" element={<><PageSeo pageKey="complaintsAppeals" /><ComplaintsAndAppealsProcedure /></>} />
          <Route path="/hfa-complaints-appeals-procedure/" element={<><PageSeo pageKey="complaintsAppeals" /><ComplaintsAndAppealsProcedure /></>} />

          <Route path="/halal-food-sampling-analysis-policy" element={<><PageSeo pageKey="foodSampling" /><FoodSamplingAndAnalysisPolicy /></>} />
          <Route path="/halal-food-sampling-analysis-policy/" element={<><PageSeo pageKey="foodSampling" /><FoodSamplingAndAnalysisPolicy /></>} />

          {/* FAQ */}
          <Route path="/faqs" element={<><PageSeo pageKey="faq" /><FAQPage /></>} />
          <Route path="/faq" element={<><PageSeo pageKey="faq" /><FAQPage /></>} />

          {/* Contact */}
          <Route path="/contact" element={<><PageSeo pageKey="contact" pageType="ContactPage" /><Contact /></>} />
          <Route path="/contact/" element={<><PageSeo pageKey="contact" pageType="ContactPage" /><Contact /></>} />

          {/* Events */}
          <Route path="/events/hfa-planning-2025" element={<><PageSeo pageKey="eventPlanning2025" article /><HFAEventPlanning2025 /></>} />
          <Route path="/events/hfa-webinar-2020" element={<><PageSeo pageKey="webinar2020" article /><HFAWebinar2020 /></>} />
          <Route path="/events/ulemah-meeting-jan-2019" element={<><PageSeo pageKey="ulemahMeeting2019" article /><HFAUleemahMeeting2019 /></>} />
          <Route path="/events/ulemah-meeting-jan-2019/" element={<><PageSeo pageKey="ulemahMeeting2019" article /><HFAUleemahMeeting2019 /></>} />

          {/* HHIC Events */}
          <Route path="/events/hhic2019" element={<><PageSeo pageKey="hhic2019" article /><HHIC2019 /></>} />
          <Route path="/events/hhic2019/" element={<><PageSeo pageKey="hhic2019" article /><HHIC2019 /></>} />

          <Route path="/events/hhic2018" element={<><PageSeo pageKey="hhic2018" article /><HHIC2018 /></>} />
          <Route path="/events/hhic2018/" element={<><PageSeo pageKey="hhic2018" article /><HHIC2018 /></>} />

          <Route path="/events/hhic2017" element={<><PageSeo pageKey="hhic2017" article /><HHIC2017 /></>} />
          <Route path="/events/hhic2017/" element={<><PageSeo pageKey="hhic2017" article /><HHIC2017 /></>} />

          <Route path="/events/hhic2016" element={<><PageSeo pageKey="hhic2016" article /><HHIC2016 /></>} />
          <Route path="/events/hhic2016/" element={<><PageSeo pageKey="hhic2016" article /><HHIC2016 /></>} />

          <Route path="/events/hhic2015" element={<><PageSeo pageKey="hhic2015" article /><HHIC2015 /></>} />
          <Route path="/events/hhic2015/" element={<><PageSeo pageKey="hhic2015" article /><HHIC2015 /></>} />

          {/* Muslim Expo */}
          <Route path="/events/muslimlife2016" element={<><PageSeo pageKey="muslimExpo" article /><MuslimExpo /></>} />
          <Route path="/events/muslimlife2016/" element={<><PageSeo pageKey="muslimExpo" article /><MuslimExpo /></>} />

          {/* Find More */}
          <Route path="/find-more-halal-food-authourity" element={<><PageSeo pageKey="findMore" /><FindMoreHalalFoodAuthority /></>} />
          <Route path="/find-more-halal-food-authourity/" element={<><PageSeo pageKey="findMore" /><FindMoreHalalFoodAuthority /></>} />

          {/* Product Categories */}
          <Route path="/food-and-beverages" element={<><PageSeo pageKey="foodBeverages" /><FoodAndBeverages /></>} />
          <Route path="/food-and-beverages/" element={<><PageSeo pageKey="foodBeverages" /><FoodAndBeverages /></>} />

          <Route path="/cosmetics" element={<><PageSeo pageKey="cosmetics" /><Cosmetics /></>} />
          <Route path="/cosmetics/" element={<><PageSeo pageKey="cosmetics" /><Cosmetics /></>} />

          <Route path="/pharmaceuticals" element={<><PageSeo pageKey="pharmaceuticals" /><Pharmaceuticals /></>} />
          <Route path="/pharmaceuticals/" element={<><PageSeo pageKey="pharmaceuticals" /><Pharmaceuticals /></>} />

          <Route path="/ingredients" element={<><PageSeo pageKey="ingredients" /><Ingredients /></>} />
          <Route path="/ingredients/" element={<><PageSeo pageKey="ingredients" /><Ingredients /></>} />

          <Route path="/additives-aromas" element={<><PageSeo pageKey="additivesAromas" /><AdditivesAndAromas /></>} />
          <Route path="/additives-aromas/" element={<><PageSeo pageKey="additivesAromas" /><AdditivesAndAromas /></>} />

          <Route path="/packaging-materials" element={<><PageSeo pageKey="packaging" /><PackagingMaterials /></>} />
          <Route path="/packaging-materials/" element={<><PageSeo pageKey="packaging" /><PackagingMaterials /></>} />

          {/* UK Parliament */}
          <Route path="/uk-parliament-debate-on-banning-non-stun-slaughter-on-9th-may-hfa-perspective" element={<><PageSeo pageKey="ukParliamentDebate" article /><UKParliamentDebateOnBanning /></>} />
          <Route path="/uk-parliament-debate-on-banning-non-stun-slaughter-on-9th-may-hfa-perspective/" element={<><PageSeo pageKey="ukParliamentDebate" article /><UKParliamentDebateOnBanning /></>} />

          {/* Our Clients */}
          <Route path="/our-clients" element={<><PageSeo pageKey="ourClients" pageType="CollectionPage" /><OurClients /></>} />
          <Route path="/our-clients/" element={<><PageSeo pageKey="ourClients" pageType="CollectionPage" /><OurClients /></>} />

          {/* Exporting */}
          <Route path="/exporting-your-products-to-indonesia" element={<><PageSeo pageKey="exportIndonesia" article /><ExportingYourProductsToIndonesia /></>} />
          <Route path="/exporting-your-products-to-indonesia/" element={<><PageSeo pageKey="exportIndonesia" article /><ExportingYourProductsToIndonesia /></>} />

          {/* Events List */}
          <Route path="/our-events" element={<><PageSeo pageKey="eventsList" pageType="CollectionPage" /><Events /></>} />
          <Route path="/our-events/" element={<><PageSeo pageKey="eventsList" pageType="CollectionPage" /><Events /></>} />
          <Route path="/events" element={<><PageSeo pageKey="eventsList" pageType="CollectionPage" /><Events /></>} />
          <Route path="/events/" element={<><PageSeo pageKey="eventsList" pageType="CollectionPage" /><Events /></>} />

          {/* NotFound page */}
          <Route path="*" element={<><PageSeo pageKey="notFound" noindex /><NotFound /></>} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;

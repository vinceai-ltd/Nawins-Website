import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch } from "wouter";
import React, { Suspense } from "react";
import NawinsAssistant from "@/components/shared/NawinsAssistant";
import MobileStickyBar from "@/components/shared/MobileStickyBar";
import CookieConsent from "@/components/shared/CookieConsent";
import PageLoader from "@/components/shared/PageLoader";
import ScrollProgress from "@/components/shared/ScrollProgress";
import { MotionConfig } from "framer-motion";
import ErrorBoundary from "./components/layout/ErrorBoundary";
import SeoManager from "./components/layout/SeoManager";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/home/HomePage";
import About from "./pages/about/AboutPage";
import Services from "./pages/services/ServicesPage";
import Blogs from "./pages/blogs/BlogPage";
import Contact from "./pages/contact/ContactPage";
import Tasks from "./pages/tasks/TasksPage";
import Privacy from "./pages/legal/PrivacyPage";
import Terms from "./pages/legal/TermsPage";
import Cookies from "./pages/legal/CookiesPage";
import Faq from "./pages/faq/FaqPage";

const Universities = React.lazy(() => import("./pages/universities/UniversitiesPage"));
const Gallery = React.lazy(() => import("./pages/gallery/GalleryPage"));
const Destinations = React.lazy(() => import("./pages/destinations/DestinationsPage"));
const SuccessStories = React.lazy(() => import("./pages/success-stories/SuccessStoriesPage"));
const StudyInUK = React.lazy(() => import("./pages/destinations/StudyInUKPage"));
const StudyInCanada = React.lazy(() => import("./pages/destinations/StudyInCanadaPage"));
const StudyInAustralia = React.lazy(() => import("./pages/destinations/StudyInAustraliaPage"));
const StudyInIreland = React.lazy(() => import("./pages/destinations/StudyInIrelandPage"));
const StudyInGermany = React.lazy(() => import("./pages/destinations/StudyInGermanyPage"));
const StudyInFrance = React.lazy(() => import("./pages/destinations/StudyInFrancePage"));
const StudyInNetherlands = React.lazy(() => import("./pages/destinations/StudyInNetherlandsPage"));
const StudyInNewZealand = React.lazy(() => import("./pages/destinations/StudyInNewZealandPage"));
const Careers = React.lazy(() => import("./pages/CareersPage"));
const BookConsultation = React.lazy(() => import("./pages/BookConsultationPage"));
const BlogAdmin = React.lazy(() => import("./pages/admin/BlogAdminPage"));
const AdminDashboard = React.lazy(() => import("./pages/admin/AdminDashboardPage"));
const BlogDetail = React.lazy(() => import("./pages/blogs/BlogDetailPage"));
const FreeAssessment = React.lazy(() => import("./pages/FreeAssessmentPage"));
const EligibilityChecker = React.lazy(() => import("./pages/EligibilityCheckerPage"));
const StudentEssentials = React.lazy(() => import("./pages/StudentEssentialsPage"));
const ReferAFriend = React.lazy(() => import("./pages/ReferAFriendPage"));
const ScholarshipPage = React.lazy(() => import("./pages/ScholarshipPage"));
const VisaGuidancePage = React.lazy(() => import("./pages/VisaGuidancePage"));
const StudyInCyprus = React.lazy(() => import("./pages/destinations/StudyInCyprusPage"));
const StudyInFinland = React.lazy(() => import("./pages/destinations/StudyInFinlandPage"));
const StudyInGeorgia = React.lazy(() => import("./pages/destinations/StudyInGeorgiaPage"));
const StudyInItaly = React.lazy(() => import("./pages/destinations/StudyInItalyPage"));
const StudyInJapan = React.lazy(() => import("./pages/destinations/StudyInJapanPage"));
const StudyInMalta = React.lazy(() => import("./pages/destinations/StudyInMaltaPage"));
const StudyInSweden = React.lazy(() => import("./pages/destinations/StudyInSwedenPage"));
const StudyInSingapore = React.lazy(() => import("./pages/destinations/StudyInSingaporePage"));
const StudyInSpain = React.lazy(() => import("./pages/destinations/StudyInSpainPage"));
const StudyInSouthKorea = React.lazy(() => import("./pages/destinations/StudyInSouthKoreaPage"));
const StudyInSwitzerland = React.lazy(() => import("./pages/destinations/StudyInSwitzerlandPage"));
const StudyInUSA = React.lazy(() => import("./pages/destinations/StudyInUSAPage"));
const StudyInUAE = React.lazy(() => import("./pages/destinations/StudyInUAEPage"));
const StudyInCzechRepublic = React.lazy(() => import("./pages/destinations/StudyInCzechRepublicPage"));
const TrackStatusPage = React.lazy(() => import("./pages/TrackStatusPage"));
const PartnerLeadPage = React.lazy(() => import("./pages/PartnerLeadPage"));
const BudgetCalculatorPage = React.lazy(() => import("./pages/BudgetCalculatorPage"));
const CountryComparisonPage = React.lazy(() => import("./pages/CountryComparisonPage"));
const IntakePlannerPage = React.lazy(() => import("./pages/IntakePlannerPage"));
const CollegeConnectPage = React.lazy(() => import("./pages/CollegeConnectPage"));
const PartnersPage = React.lazy(() => import("./pages/PartnersPage"));
const TamilNaduCityPage = React.lazy(() => import("./pages/local/TamilNaduCityPage"));
const TamilHomePage = React.lazy(() => import("./pages/TamilHomePage"));

function Router() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center">
        <div className="relative w-14 h-14 mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-[#FAF8F5]/20" />
          <div className="absolute inset-0 rounded-full border-2 border-[#108184] border-t-[#FAF8F5] animate-spin" />
        </div>
        <p className="text-[#FAF8F5] text-[11px] font-semibold uppercase tracking-[0.25em]">
          Nawins Education
        </p>
      </div>
    }>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/about-us" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/destinations" component={Destinations} />
        <Route path="/success-stories" component={SuccessStories} />
        <Route path="/universities" component={Universities} />
        <Route path="/blogs" component={Blogs} />
        <Route path="/blog" component={Blogs} />
        <Route path="/blogs/:slug" component={BlogDetail} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/contact-us" component={Contact} />
        <Route path="/tasks" component={Tasks} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/privacy-policy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/terms-of-service" component={Terms} />
        <Route path="/cookies" component={Cookies} />
        <Route path="/cookie-policy" component={Cookies} />
        <Route path="/faq" component={Faq} />
        {/* 11 Approved Study Destinations — New & Legacy Equivalent URLs */}
        <Route path="/destinations/united-kingdom" component={StudyInUK} />
        <Route path="/study-in-uk" component={StudyInUK} />
        <Route path="/uk" component={StudyInUK} />
        <Route path="/destinations/canada" component={StudyInCanada} />
        <Route path="/study-in-canada" component={StudyInCanada} />
        <Route path="/destinations/australia" component={StudyInAustralia} />
        <Route path="/study-in-australia" component={StudyInAustralia} />
        <Route path="/destinations/new-zealand" component={StudyInNewZealand} />
        <Route path="/study-in-new-zealand" component={StudyInNewZealand} />
        <Route path="/destinations/usa" component={StudyInUSA} />
        <Route path="/study-in-usa" component={StudyInUSA} />
        <Route path="/destinations/france" component={StudyInFrance} />
        <Route path="/study-in-france" component={StudyInFrance} />
        <Route path="/destinations/malta" component={StudyInMalta} />
        <Route path="/study-in-malta" component={StudyInMalta} />
        <Route path="/destinations/czech-republic" component={StudyInCzechRepublic} />
        <Route path="/study-in-czech-republic" component={StudyInCzechRepublic} />
        <Route path="/destinations/uae" component={StudyInUAE} />
        <Route path="/study-in-uae" component={StudyInUAE} />
        <Route path="/destinations/ireland" component={StudyInIreland} />
        <Route path="/study-in-ireland" component={StudyInIreland} />
        <Route path="/destinations/germany" component={StudyInGermany} />
        <Route path="/study-in-germany" component={StudyInGermany} />

        {/* Retired Destination Redirects */}
        <Route path="/study-in-cyprus">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-finland">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-georgia">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-italy">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-japan">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-netherlands">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-singapore">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-south-korea">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-spain">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-sweden">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/study-in-switzerland">{() => <Redirect to="/destinations" />}</Route>
        <Route path="/careers" component={Careers} />
        <Route path="/book-consultation" component={BookConsultation} />
        <Route path="/consultation" component={BookConsultation} />
        <Route path="/admin/blog" component={BlogAdmin} />
        <Route path="/admin/blogs" component={BlogAdmin} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/track" component={TrackStatusPage} />
        <Route path="/track-status" component={TrackStatusPage} />
        <Route path="/partner/submit" component={PartnerLeadPage} />
        <Route path="/free-assessment" component={FreeAssessment} />
        <Route path="/eligibility-checker" component={EligibilityChecker} />
        <Route path="/student-essentials" component={StudentEssentials} />
        <Route path="/refer-a-friend" component={ReferAFriend} />
        <Route path="/scholarships" component={ScholarshipPage} />
        <Route path="/visa-guidance" component={VisaGuidancePage} />
        <Route path="/budget-calculator" component={BudgetCalculatorPage} />
        <Route path="/country-comparison" component={CountryComparisonPage} />
        <Route path="/intake-planner" component={IntakePlannerPage} />
        <Route path="/college-connect" component={CollegeConnectPage} />
        <Route path="/partners" component={PartnersPage} />
        <Route path="/partner-with-us" component={PartnersPage} />
        <Route path="/study-abroad-consultants/:city" component={TamilNaduCityPage} />
        <Route path="/ta" component={TamilHomePage} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.55 }}>
          <TooltipProvider>
            <ScrollProgress />
            <Toaster />
            <SeoManager />
            <a
              href="#main-content"
              className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:text-brand-ink focus:px-3 focus:py-2"
            >
              Skip to content
            </a>
            <main id="main-content">
              <Router />
            </main>
            <NawinsAssistant />
            <MobileStickyBar />
            <CookieConsent />
            <PageLoader />
          </TooltipProvider>
        </MotionConfig>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

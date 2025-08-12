import React from 'react';
import { BookingProvider } from './context/BookingContext';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedListings from './components/FeaturedListings';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import LakesidePropertyListing from './components/LakesidePropertyListing';
import ModernRetreatListing from './components/ModernRetreatListing';
import GreenCottageListing from './components/GreenCottageListing';
import FishingLodgeListing from './components/FishingLodgeListing';
import PecanParkListing from './components/PecanParkListing';
import BohoHouseListing from './components/BohoHouseListing';
import LakeHouseListing from './components/LakeHouseListing';
import LuxuryFamilyEstateListing from './components/LuxuryFamilyEstateListing';
import AllHomesPage from './components/AllHomesPage';
import ChatBot from './components/ChatBot';
import ExperiencePage from './components/ExperiencePage';
import ContactPage from './components/ContactPage';

type CurrentView = 'home' | 'all-homes' | 'experience' | 'contact' | 'lakeside' | 'modern-retreat' | 'green-cottage' | 'fishing-lodge' | 'pecan-park' | 'boho-house' | 'lake-house' | 'luxury-estate';

function App() {
  const [currentView, setCurrentView] = React.useState<CurrentView>('home');

  // Handle navigation from header
  React.useEffect(() => {
    const handleExperienceNavigation = () => {
      setCurrentView('experience');
    };
    
    const handleContactNavigation = () => {
      setCurrentView('contact');
    };

    window.addEventListener('navigate-to-experience', handleExperienceNavigation);
    window.addEventListener('navigate-to-contact', handleContactNavigation);

    return () => {
      window.removeEventListener('navigate-to-experience', handleExperienceNavigation);
      window.removeEventListener('navigate-to-contact', handleContactNavigation);
    };
  }, []);

  const showProperty = (propertyId: number) => {
    if (propertyId === 999) {
      setCurrentView('all-homes');
      return;
    }
    if (propertyId === 1) {
      setCurrentView('pecan-park');
    } else if (propertyId === 2) {
      setCurrentView('boho-house');
    } else if (propertyId === 3) {
      setCurrentView('luxury-estate');
    } else if (propertyId === 4) {
      setCurrentView('green-cottage');
    } else if (propertyId === 7) {
      setCurrentView('fishing-lodge');
    } else if (propertyId === 8) {
      setCurrentView('lake-house');
    }
  };

  return (
    <BookingProvider>
      {currentView === 'experience' ? (
        <ExperiencePage onBack={() => setCurrentView('home')} />
      ) : currentView === 'contact' ? (
        <ContactPage onBack={() => setCurrentView('home')} />
      ) : currentView === 'all-homes' ? (
        <AllHomesPage onBack={() => setCurrentView('home')} onPropertyClick={showProperty} />
      ) : currentView === 'pecan-park' ? (
        <PecanParkListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'boho-house' ? (
        <BohoHouseListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'modern-retreat' ? (
        <ModernRetreatListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'green-cottage' ? (
        <GreenCottageListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'fishing-lodge' ? (
        <FishingLodgeListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'lake-house' ? (
        <LakeHouseListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'luxury-estate' ? (
        <LuxuryFamilyEstateListing onBack={() => setCurrentView('home')} />
      ) : currentView === 'lakeside' ? (
        <LakesidePropertyListing onBack={() => setCurrentView('home')} />
      ) : (
        <div className="min-h-screen">
          <Header />
          <Hero />
          <FeaturedListings onPropertyClick={showProperty} />
          <Testimonials />
          <Footer />
        </div>
      )}
      <ChatBot />
    </BookingProvider>
  );
}

export default App;
import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import InvitationApp from './components/InvitationApp'; 
import HeartsBackground from './components/HeartsBackground';
import VerseSection from './components/VerseSection';
import InvitationDetails from './components/InvitationDetails';
import ParentsSection from './components/ParentsSection';
import CountdownSection from './components/CountdownSection';
import VenueSection from './components/VenueSection';
import ClosingSection from './components/ClosingSection';
import Footer from './components/Footer';
import StorySection from './components/StorySection';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen  text-[#f5ede0] overflow-x-hidden">
      
      {!isOpen ? (
        <WelcomeScreen onOpen={() => setIsOpen(true)} />
      ) : (
        <div className="animate-in fade-in duration-1000">
 <HeartsBackground/>
          <InvitationApp />
             <VerseSection />
             <StorySection/>
             <InvitationDetails />
             <ParentsSection/>
             <CountdownSection/>
             <VenueSection/>
             <ClosingSection/>
             <Footer/>
        </div>
      )}
      
    </div>
  );
}

export default App;
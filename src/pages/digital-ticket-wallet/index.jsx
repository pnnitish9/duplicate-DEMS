import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TicketCard from './components/TicketCard';
import WalletStats from './components/WalletStats';
import FilterTabs from './components/FilterTabs';
import QuickActions from './components/QuickActions';
import TicketDetailModal from './components/TicketDetailModal.jsx';
import EmptyState from './components/EmptyState';

const DigitalTicketWallet = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Mock ticket data
  const mockTickets = [
  {
    id: 1,
    ticketId: "TKT-2024-001",
    eventName: "Annual Tech Conference 2024",
    eventImage: "https://images.unsplash.com/photo-1666744425481-b2ac3cc167b9",
    eventImageAlt: "Modern conference hall with large screens displaying tech presentations and attendees networking",
    venue: "Grand Convention Center",
    fullAddress: "123 Convention Blvd, Tech City, TC 12345",
    date: "2024-11-15",
    time: "09:00",
    status: "active",
    seat: "Section A, Row 5, Seat 12",
    price: "$299.00",
    description: `Join industry leaders and innovators for the most anticipated tech conference of the year. Featuring keynote speakers from major tech companies, hands-on workshops, and networking opportunities.\n\nThis year's theme focuses on AI, blockchain, and sustainable technology solutions that will shape the future of our digital world.`,
    contact: "support@techconf2024.com | (555) 123-4567"
  },
  {
    id: 2,
    ticketId: "TKT-2024-002",
    eventName: "University Career Fair",
    eventImage: "https://images.unsplash.com/photo-1677594333036-147bda027c6e",
    eventImageAlt: "Professional career fair with recruiters at booths talking to students in business attire",
    venue: "Student Union Building",
    fullAddress: "456 University Ave, College Town, CT 67890",
    date: "2024-11-20",
    time: "10:00",
    status: "upcoming",
    seat: null,
    price: "Free",
    description: `Connect with top employers and explore career opportunities across various industries. Over 100 companies will be present offering internships, entry-level positions, and graduate programs.\n\nBring multiple copies of your resume and dress professionally. Pre-registration is recommended for priority access to popular employers.`,
    contact: "careers@university.edu | (555) 987-6543"
  },
  {
    id: 3,
    ticketId: "TKT-2024-003",
    eventName: "Jazz Night at Blue Moon",
    eventImage: "https://images.unsplash.com/photo-1567588435087-90156caeea91",
    eventImageAlt: "Intimate jazz club with musicians performing on stage under warm blue lighting and audience at small tables",
    venue: "Blue Moon Jazz Club",
    fullAddress: "789 Music Street, Downtown, DT 54321",
    date: "2024-10-25",
    time: "20:00",
    status: "expired",
    seat: "Table 8",
    price: "$45.00",
    description: `An unforgettable evening of smooth jazz featuring the renowned Blue Moon Quartet. Experience classic jazz standards and contemporary interpretations in an intimate setting.\n\nComplimentary appetizers included with ticket purchase. Full bar and dinner menu available for additional purchase.`,
    contact: "info@bluemoonjazz.com | (555) 456-7890"
  },
  {
    id: 4,
    ticketId: "TKT-2024-004",
    eventName: "Digital Marketing Workshop",
    eventImage: "https://images.unsplash.com/photo-1581547848438-56681f9cdce0",
    eventImageAlt: "Modern workshop room with participants using laptops and tablets while instructor presents digital marketing concepts on whiteboard",
    venue: "Innovation Hub",
    fullAddress: "321 Startup Lane, Business District, BD 98765",
    date: "2024-11-25",
    time: "14:00",
    status: "active",
    seat: "Workshop Room B",
    price: "$149.00",
    description: `Master the latest digital marketing strategies and tools in this comprehensive hands-on workshop. Learn SEO, social media marketing, content creation, and analytics.\n\nAll materials and software access included. Participants will receive a certificate of completion and exclusive access to our online resource library.`,
    contact: "workshops@innovationhub.com | (555) 234-5678"
  }];


  // Mock wallet statistics
  const mockStats = {
    activeTickets: 2,
    upcomingEvents: 3,
    eventsAttended: 12,
    totalSaved: "$1,247"
  };

  // Filter tickets based on active filter
  const filteredTickets = mockTickets?.filter((ticket) => {
    if (activeFilter === 'all') return true;
    return ticket?.status === activeFilter;
  });

  // Calculate ticket counts for filter tabs
  const ticketCounts = {
    all: mockTickets?.length,
    active: mockTickets?.filter((t) => t?.status === 'active')?.length,
    upcoming: mockTickets?.filter((t) => t?.status === 'upcoming')?.length,
    expired: mockTickets?.filter((t) => t?.status === 'expired')?.length
  };

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleViewDetails = (ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  };

  const handleShareTicket = (ticket) => {
    if (navigator.share) {
      navigator.share({
        title: ticket?.eventName,
        text: `Check out this event: ${ticket?.eventName}`,
        url: window.location?.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard?.writeText(`${ticket?.eventName} - ${window.location?.href}`);
      // You could show a toast notification here
    }
  };

  const handleDownloadTicket = (ticket) => {
    // Mock download functionality
    console.log('Downloading ticket:', ticket?.ticketId);
    // In a real app, this would generate and download a PDF
  };

  const handleScanTicket = () => {
    // Mock QR scanner functionality
    console.log('Opening QR scanner...');
    // In a real app, this would open camera for QR scanning
  };

  const handleAddToWallet = () => {
    // Mock add to wallet functionality
    console.log('Adding ticket to wallet...');
    // In a real app, this would show import options
  };

  const handleAddToAppleWallet = (ticket) => {
    // Mock Apple Wallet integration
    console.log('Adding to Apple Wallet:', ticket?.ticketId);
    // In a real app, this would generate .pkpass file
  };

  const handleAddToGooglePay = (ticket) => {
    // Mock Google Pay integration
    console.log('Adding to Google Pay:', ticket?.ticketId);
    // In a real app, this would use Google Pay API
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Digital Ticket Wallet - DEMP Portal</title>
        <meta name="description" content="Manage your event tickets with offline access. Secure QR-based digital ticketing system with Apple Wallet and Google Pay integration." />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Offline Indicator */}
        {isOffline &&
        <div className="bg-warning text-warning-foreground px-6 py-3 text-center">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="WifiOff" size={20} />
              <span className="font-medium">You're offline - Your tickets are still accessible</span>
            </div>
          </div>
        }

        <div className="container mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">My Ticket Wallet</h1>
              <p className="text-text-secondary">Manage your event tickets and access them offline</p>
            </div>
            <div className="hidden sm:flex items-center space-x-3">
              <Button variant="outline" iconName="Settings" onClick={() => console.log('Settings')}>
                Settings
              </Button>
              <Button variant="default" iconName="Plus" onClick={handleAddToWallet}>
                Add Ticket
              </Button>
            </div>
          </div>

          {/* Wallet Statistics */}
          <WalletStats stats={mockStats} />

          {/* Quick Actions */}
          <QuickActions
            onScanTicket={handleScanTicket}
            onAddToWallet={handleAddToWallet} />


          {/* Filter Tabs */}
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            ticketCounts={ticketCounts} />


          {/* Tickets Grid */}
          {filteredTickets?.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTickets?.map((ticket) =>
            <TicketCard
              key={ticket?.id}
              ticket={ticket}
              onViewDetails={handleViewDetails}
              onShare={handleShareTicket}
              onDownload={handleDownloadTicket} />

            )}
            </div> :

          <EmptyState filter={activeFilter} />
          }

          {/* Mobile Action Buttons */}
          <div className="sm:hidden fixed bottom-6 left-6 right-6 flex space-x-3">
            <Button variant="outline" fullWidth iconName="QrCode" onClick={handleScanTicket}>
              Scan QR
            </Button>
            <Button variant="default" fullWidth iconName="Plus" onClick={handleAddToWallet}>
              Add Ticket
            </Button>
          </div>
        </div>
      </main>
      {/* Ticket Detail Modal */}
      <TicketDetailModal
        ticket={selectedTicket}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToAppleWallet={handleAddToAppleWallet}
        onAddToGooglePay={handleAddToGooglePay} />

    </div>);

};

export default DigitalTicketWallet;
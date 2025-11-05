import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SearchFilters from './components/SearchFilters';
import EventCard from './components/EventCard';
import EventDetailModal from './components/EventDetailModal';
import FeaturedEvents from './components/FeaturedEvents';
import EventCategories from './components/EventCategories';
import RecommendedEvents from './components/RecommendedEvents';

const EventDiscoveryDetails = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [sortBy, setSortBy] = useState('date');
  const [loading, setLoading] = useState(true);

  // Mock events data
  const mockEvents = [
  {
    id: 1,
    title: "AI & Machine Learning Symposium 2024",
    organizer: "Computer Science Department",
    category: "Academic",
    date: "2024-11-15",
    time: "09:00",
    location: "Main Auditorium",
    address: "123 University Ave, Campus Building A",
    registeredCount: 245,
    capacity: 300,
    image: "https://images.unsplash.com/photo-1733397315165-dca1ba4927ae",
    imageAlt: "Modern conference hall with large screen displaying AI and machine learning graphics",
    description: `Join leading experts in artificial intelligence and machine learning for a comprehensive symposium covering the latest developments in the field. This event features keynote presentations, panel discussions, and networking opportunities with industry professionals and researchers.`,
    highlights: [
    "Keynote by renowned AI researcher Dr. Sarah Johnson",
    "Interactive workshops on machine learning applications",
    "Networking session with industry professionals",
    "Certificate of participation provided"],

    isPopular: true,
    isSaved: false,
    friendsAttending: [
    {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
      avatarAlt: "Professional headshot of Alex Chen, young Asian man with glasses in business casual attire"
    },
    {
      name: "Maria Rodriguez",
      avatar: "https://images.unsplash.com/photo-1734521992144-5a4d0ea55952",
      avatarAlt: "Professional headshot of Maria Rodriguez, Hispanic woman with long dark hair in professional blazer"
    }],

    matchReason: "Matches your interest in Technology"
  },
  {
    id: 2,
    title: "Cultural Heritage Festival",
    organizer: "International Student Association",
    category: "Cultural",
    date: "2024-11-20",
    time: "14:00",
    location: "Outdoor Campus Plaza",
    address: "Central Campus Plaza, University Grounds",
    registeredCount: 189,
    capacity: 500,
    image: "https://images.unsplash.com/photo-1543820845-284dd4bf2b1d",
    imageAlt: "Vibrant outdoor festival with colorful decorations, food stalls, and people in traditional cultural attire",
    description: `Celebrate the rich diversity of our campus community at the annual Cultural Heritage Festival. Experience traditional music, dance, food, and art from around the world in this vibrant celebration of multiculturalism.`,
    highlights: [
    "Traditional performances from 15+ countries",
    "International food court with authentic cuisines",
    "Cultural art exhibitions and workshops",
    "Live music and dance performances"],

    isPopular: false,
    isSaved: true,
    friendsAttending: [
    {
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1676618228406-5513fe6a194a",
      avatarAlt: "Professional headshot of David Kim, Korean man in casual shirt smiling at camera"
    }],

    matchReason: "Popular among your connections"
  },
  {
    id: 3,
    title: "Annual Basketball Championship",
    organizer: "Athletics Department",
    category: "Sports",
    date: "2024-11-18",
    time: "18:00",
    location: "Sports Complex Arena",
    address: "University Sports Complex, West Campus",
    registeredCount: 156,
    capacity: 200,
    image: "https://images.unsplash.com/photo-1641737995685-9d5486a4b509",
    imageAlt: "Indoor basketball arena with bright lights, wooden court, and spectator seating filled with cheering fans",
    description: `Cheer on our university teams in the most anticipated basketball event of the year. Join fellow students, faculty, and alumni for an evening of competitive sports and school spirit.`,
    highlights: [
    "Championship finals between top university teams",
    "Halftime entertainment and performances",
    "Food and beverage concessions available",
    "Post-game celebration with players"],

    isPopular: true,
    isSaved: false,
    friendsAttending: [],
    matchReason: "Trending in Sports category"
  },
  {
    id: 4,
    title: "Entrepreneurship Workshop Series",
    organizer: "Business Innovation Center",
    category: "Workshop",
    date: "2024-11-22",
    time: "10:00",
    location: "Innovation Lab",
    address: "Business Building, Room 205",
    registeredCount: 78,
    capacity: 100,
    image: "https://images.unsplash.com/photo-1597377871470-3d5612ab897b",
    imageAlt: "Modern workshop space with entrepreneurs collaborating around tables with laptops, whiteboards, and startup materials",
    description: `Learn from successful entrepreneurs and develop your business ideas in this intensive workshop series. Perfect for students interested in starting their own ventures or joining startup teams.`,
    highlights: [
    "Pitch development and presentation skills",
    "Funding and investment strategies",
    "Networking with local entrepreneurs",
    "Business plan development guidance"],

    isPopular: false,
    isSaved: false,
    friendsAttending: [
    {
      name: "Sarah Wilson",
      avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
      avatarAlt: "Professional headshot of Sarah Wilson, blonde woman in business suit with confident smile"
    },
    {
      name: "James Thompson",
      avatar: "https://images.unsplash.com/photo-1585066047759-3438c34cf676",
      avatarAlt: "Professional headshot of James Thompson, Caucasian man with beard in casual business attire"
    }],

    matchReason: "Based on your Business major"
  },
  {
    id: 5,
    title: "Research Symposium: Climate Change Solutions",
    organizer: "Environmental Science Department",
    category: "Academic",
    date: "2024-11-25",
    time: "13:00",
    location: "Science Building Auditorium",
    address: "Science Complex, Building C, Level 2",
    registeredCount: 134,
    capacity: 180,
    image: "https://images.unsplash.com/photo-1575029644286-efb9039cac46",
    imageAlt: "Scientific conference room with researchers presenting climate data on large screens to engaged audience",
    description: `Explore cutting-edge research on climate change mitigation and adaptation strategies. This symposium brings together leading researchers, policymakers, and students to discuss innovative solutions for environmental challenges.`,
    highlights: [
    "Latest research findings on renewable energy",
    "Policy discussions with environmental experts",
    "Student research poster presentations",
    "Collaborative project opportunities"],

    isPopular: false,
    isSaved: true,
    friendsAttending: [],
    matchReason: "Matches your Environmental Studies interest"
  },
  {
    id: 6,
    title: "Spring Concert: University Orchestra",
    organizer: "Music Department",
    category: "Cultural",
    date: "2024-11-28",
    time: "19:30",
    location: "Concert Hall",
    address: "Arts Building, Main Concert Hall",
    registeredCount: 267,
    capacity: 350,
    image: "https://images.unsplash.com/photo-1632685141010-2b97439b4108",
    imageAlt: "Elegant concert hall with full orchestra on stage, warm lighting, and audience in formal attire",
    description: `Experience the beauty of classical music performed by our talented university orchestra. This evening concert features a diverse repertoire of classical and contemporary pieces.`,
    highlights: [
    "Performance of Beethoven\'s Symphony No. 9",
    "Solo performances by music students",
    "Pre-concert talk by the conductor",
    "Reception with performers after the show"],

    isPopular: true,
    isSaved: false,
    friendsAttending: [
    {
      name: "Emily Davis",
      avatar: "https://images.unsplash.com/photo-1671586366290-f21218963a9b",
      avatarAlt: "Professional headshot of Emily Davis, young woman with curly hair in elegant evening attire"
    }],

    matchReason: "Popular in Cultural events"
  }];


  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setEvents(mockEvents);
      setFilteredEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (filters) => {
    let filtered = [...events];

    if (filters?.query) {
      filtered = filtered?.filter((event) =>
      event?.title?.toLowerCase()?.includes(filters?.query?.toLowerCase()) ||
      event?.organizer?.toLowerCase()?.includes(filters?.query?.toLowerCase()) ||
      event?.category?.toLowerCase()?.includes(filters?.query?.toLowerCase())
      );
    }

    if (filters?.category && filters?.category !== 'all') {
      filtered = filtered?.filter((event) =>
      event?.category?.toLowerCase() === filters?.category?.toLowerCase()
      );
    }

    if (filters?.location) {
      filtered = filtered?.filter((event) =>
      event?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase())
      );
    }

    if (filters?.dateRange?.start) {
      filtered = filtered?.filter((event) => event?.date >= filters?.dateRange?.start);
    }

    if (filters?.dateRange?.end) {
      filtered = filtered?.filter((event) => event?.date <= filters?.dateRange?.end);
    }

    setFilteredEvents(filtered);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      setFilteredEvents(events);
    } else {
      let filtered = events?.filter((event) =>
      event?.category?.toLowerCase() === categoryId?.toLowerCase()
      );
      setFilteredEvents(filtered);
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleShare = (event) => {
    if (navigator.share) {
      navigator.share({
        title: event?.title,
        text: `Check out this event: ${event?.title}`,
        url: window.location?.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard?.writeText(window.location?.href);
      // You could show a toast notification here
    }
  };

  const handleSave = (eventId) => {
    setEvents((prevEvents) =>
    prevEvents?.map((event) =>
    event?.id === eventId ?
    { ...event, isSaved: !event?.isSaved } :
    event
    )
    );
    setFilteredEvents((prevEvents) =>
    prevEvents?.map((event) =>
    event?.id === eventId ?
    { ...event, isSaved: !event?.isSaved } :
    event
    )
    );
  };

  const sortOptions = [
  { value: 'date', label: 'Date' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'title', label: 'Title' },
  { value: 'registrations', label: 'Registrations' }];


  const handleSort = (sortType) => {
    setSortBy(sortType);
    let sorted = [...filteredEvents];

    switch (sortType) {
      case 'date':
        sorted?.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'popularity':
        sorted?.sort((a, b) => b?.registeredCount - a?.registeredCount);
        break;
      case 'title':
        sorted?.sort((a, b) => a?.title?.localeCompare(b?.title));
        break;
      case 'registrations':
        sorted?.sort((a, b) => b?.registeredCount - a?.registeredCount);
        break;
      default:
        break;
    }

    setFilteredEvents(sorted);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-center h-64">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-text-secondary">Loading events...</span>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Icon name="Calendar" size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Discover Events</h1>
                <p className="text-text-secondary">Find and join amazing events happening on campus</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={20} className="text-primary" strokeWidth={2} />
                  <div>
                    <p className="text-2xl font-bold text-text-primary">{events?.length}</p>
                    <p className="text-xs text-text-secondary">Total Events</p>
                  </div>
                </div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={20} className="text-success" strokeWidth={2} />
                  <div>
                    <p className="text-2xl font-bold text-text-primary">24</p>
                    <p className="text-xs text-text-secondary">This Week</p>
                  </div>
                </div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={20} className="text-warning" strokeWidth={2} />
                  <div>
                    <p className="text-2xl font-bold text-text-primary">1.2k</p>
                    <p className="text-xs text-text-secondary">Registered</p>
                  </div>
                </div>
              </div>
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Heart" size={20} className="text-error" strokeWidth={2} />
                  <div>
                    <p className="text-2xl font-bold text-text-primary">89</p>
                    <p className="text-xs text-text-secondary">Saved</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <SearchFilters onFiltersChange={handleSearch} onSearch={handleSearch} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <EventCategories
                selectedCategory={selectedCategory}
                onCategorySelect={handleCategorySelect} />

              
              <FeaturedEvents
                events={events?.filter((e) => e?.isPopular)}
                onEventClick={handleEventClick} />

              
              <RecommendedEvents
                events={events?.filter((e) => e?.matchReason)}
                onEventClick={handleEventClick} />

            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {selectedCategory === 'all' ? 'All Events' : `${selectedCategory?.charAt(0)?.toUpperCase() + selectedCategory?.slice(1)} Events`}
                  </h2>
                  <p className="text-sm text-text-secondary">
                    Showing {filteredEvents?.length} of {events?.length} events
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => handleSort(e?.target?.value)}
                    className="px-3 py-2 border border-border rounded-lg text-sm bg-card text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">

                    {sortOptions?.map((option) =>
                    <option key={option?.value} value={option?.value}>
                        Sort by {option?.label}
                      </option>
                    )}
                  </select>

                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-smooth ${
                      viewMode === 'grid' ? 'bg-card text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`
                      }>

                      <Icon name="Grid3X3" size={16} strokeWidth={2} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-smooth ${
                      viewMode === 'list' ? 'bg-card text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`
                      }>

                      <Icon name="List" size={16} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Events Grid/List */}
              {filteredEvents?.length === 0 ?
              <div className="text-center py-12">
                  <Icon name="Calendar" size={48} className="text-text-secondary mx-auto mb-4" strokeWidth={1} />
                  <h3 className="text-lg font-medium text-text-primary mb-2">No events found</h3>
                  <p className="text-text-secondary mb-4">Try adjusting your search criteria or browse different categories.</p>
                  <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory('all');
                    setFilteredEvents(events);
                  }}>

                    Show All Events
                  </Button>
                </div> :

              <div className={`${
              viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}`
              }>
                  {filteredEvents?.map((event) =>
                <EventCard
                  key={event?.id}
                  event={event}
                  onShare={handleShare}
                  onSave={handleSave} />

                )}
                </div>
              }

              {/* Load More Button */}
              {filteredEvents?.length > 0 &&
              <div className="text-center mt-8">
                  <Button
                  variant="outline"
                  size="lg"
                  iconName="ChevronDown"
                  iconPosition="right">

                    Load More Events
                  </Button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onShare={handleShare}
        onSave={handleSave} />

    </div>);

};

export default EventDiscoveryDetails;
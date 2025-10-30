// Data
const clubsData = [
  {
    id: 1,
    name: "Coding Club",
    category: "Technology",
    description: "Learn, build, and innovate together. Weekly coding sessions, hackathons, and tech talks with industry experts.",
    members: 156,
    activity: "Very Active",
    meeting: "Weekly",
    founded: 2018,
    image_color: "#2563EB",
    icon: "💻",
    tagline: "Code. Create. Innovate.",
    fullDescription: "The Coding Club is a vibrant community of programmers, developers, and tech enthusiasts. We organize weekly coding sessions where members collaborate on projects, participate in hackathons, and attend tech talks from industry professionals. Whether you're a beginner or an experienced coder, you'll find a welcoming environment to grow your skills.",
    leadership: [{name: "Alex Chen", role: "President"}, {name: "Sarah Kim", role: "Vice President"}],
    upcomingEvents: ["Hackathon 2025"]
  },
  {
    id: 2,
    name: "Dance Society",
    category: "Arts & Culture",
    description: "Express yourself through movement. Contemporary, hip-hop, classical - all dance forms welcome. Regular performances and workshops.",
    members: 89,
    activity: "Very Active",
    meeting: "Bi-weekly",
    founded: 2015,
    image_color: "#EC4899",
    icon: "💃",
    tagline: "Move. Express. Inspire.",
    fullDescription: "The Dance Society brings together dancers of all styles and skill levels. From contemporary and hip-hop to classical and folk, we celebrate all forms of dance. Our bi-weekly sessions include choreography workshops, technique classes, and open practice sessions. We perform at college events and host our annual showcase.",
    leadership: [{name: "Maya Patel", role: "Choreographer"}, {name: "David Lee", role: "Coordinator"}],
    upcomingEvents: ["Annual Dance Showcase"]
  },
  {
    id: 3,
    name: "Environmental Club",
    category: "Social Service",
    description: "Making campus greener, one initiative at a time. Tree plantation drives, awareness campaigns, and sustainability projects.",
    members: 124,
    activity: "Active",
    meeting: "Monthly",
    founded: 2017,
    image_color: "#10B981",
    icon: "🌱",
    tagline: "Green Today. Green Tomorrow.",
    fullDescription: "The Environmental Club is dedicated to making our campus and community more sustainable. We organize tree plantation drives, recycling initiatives, and awareness campaigns about environmental issues. Join us in our mission to create a greener future through practical action and education.",
    leadership: [{name: "Emma Watson", role: "President"}, {name: "Ryan Green", role: "Project Lead"}],
    upcomingEvents: ["Campus Plantation Drive"]
  },
  {
    id: 4,
    name: "Photography Club",
    category: "Arts & Culture",
    description: "Capture moments, tell stories. Photo walks, editing workshops, and annual exhibitions for all skill levels.",
    members: 98,
    activity: "Active",
    meeting: "Weekly",
    founded: 2016,
    image_color: "#F59E0B",
    icon: "📷",
    tagline: "Capture. Create. Showcase.",
    fullDescription: "The Photography Club is a community for photography enthusiasts to learn, share, and grow. We organize weekly photo walks, editing workshops, and critique sessions. Our annual exhibition showcases the best work from our members. Whether you shoot on a smartphone or a DSLR, you're welcome here.",
    leadership: [{name: "James Miller", role: "President"}, {name: "Lisa Chang", role: "Workshop Coordinator"}],
    upcomingEvents: ["Photography Exhibition"]
  },
  {
    id: 5,
    name: "Entrepreneurship Cell",
    category: "Entrepreneurship",
    description: "Turn ideas into reality. Startup mentorship, business plan competitions, and networking with successful entrepreneurs.",
    members: 143,
    activity: "Very Active",
    meeting: "Weekly",
    founded: 2019,
    image_color: "#8B5CF6",
    icon: "💡",
    tagline: "Ideate. Innovate. Execute.",
    fullDescription: "The Entrepreneurship Cell nurtures the startup ecosystem on campus. We provide mentorship, organize business plan competitions, and facilitate networking with successful entrepreneurs and investors. Our members have launched several successful startups and we continue to support the next generation of innovators.",
    leadership: [{name: "Raj Sharma", role: "CEO"}, {name: "Priya Gupta", role: "Operations Head"}],
    upcomingEvents: ["Startup Pitch Competition"]
  },
  {
    id: 6,
    name: "Drama Society",
    category: "Arts & Culture",
    description: "Lights, camera, action! Annual plays, street theatre, and acting workshops. Unleash your inner performer.",
    members: 76,
    activity: "Active",
    meeting: "Bi-weekly",
    founded: 2014,
    image_color: "#EF4444",
    icon: "🎭",
    tagline: "Act. Perform. Transform.",
    fullDescription: "The Drama Society is your stage to shine. We produce annual plays, organize street theatre performances, and conduct acting workshops. From Shakespearean classics to contemporary productions, we explore diverse theatrical forms. Join us to discover and develop your acting talents.",
    leadership: [{name: "Michael Brown", role: "Director"}, {name: "Sophie Turner", role: "Producer"}],
    upcomingEvents: ["Street Play - Social Awareness"]
  },
  {
    id: 7,
    name: "Robotics Club",
    category: "Technology",
    description: "Build the future with your hands. Design, program, and compete with robots in national competitions.",
    members: 67,
    activity: "Active",
    meeting: "Weekly",
    founded: 2019,
    image_color: "#6366F1",
    icon: "🤖",
    tagline: "Design. Build. Compete.",
    fullDescription: "The Robotics Club combines mechanical engineering, electronics, and programming to build amazing robots. We participate in national competitions, organize robo-wars, and conduct workshops on robotics and automation. Whether you're interested in hardware or software, there's a place for you in our team.",
    leadership: [{name: "Tom Anderson", role: "Technical Lead"}, {name: "Nina Patel", role: "President"}],
    upcomingEvents: ["Robo Wars Competition"]
  },
  {
    id: 8,
    name: "Basketball Team",
    category: "Sports",
    description: "Teamwork makes the dream work. Practice sessions, inter-college tournaments, and fitness training.",
    members: 45,
    activity: "Very Active",
    meeting: "Daily",
    founded: 2015,
    image_color: "#F97316",
    icon: "🏀",
    tagline: "Play. Train. Win.",
    fullDescription: "The Basketball Team represents our college in inter-college tournaments and leagues. We have daily practice sessions focusing on skills, strategy, and fitness. Whether you're an experienced player or just starting out, our team welcomes all who are passionate about the game.",
    leadership: [{name: "Marcus Johnson", role: "Captain"}, {name: "Kevin Smith", role: "Coach"}],
    upcomingEvents: ["Inter-College Basketball Match"]
  },
  {
    id: 9,
    name: "Literary Society",
    category: "Literature",
    description: "For the love of words. Book clubs, poetry slams, creative writing workshops, and author interactions.",
    members: 112,
    activity: "Active",
    meeting: "Bi-weekly",
    founded: 2016,
    image_color: "#14B8A6",
    icon: "📚",
    tagline: "Read. Write. Inspire.",
    fullDescription: "The Literary Society is a haven for book lovers and writers. We organize book club meetings, poetry slams, creative writing workshops, and author interaction sessions. Our members publish a literary magazine and participate in inter-college literature festivals. Join us to celebrate the written word.",
    leadership: [{name: "Emily Roberts", role: "Editor-in-Chief"}, {name: "Daniel White", role: "President"}],
    upcomingEvents: ["Poetry Slam Night"]
  },
  {
    id: 10,
    name: "Music Club",
    category: "Music",
    description: "Where melodies meet passion. Jam sessions, live performances, and music theory workshops for all genres.",
    members: 134,
    activity: "Very Active",
    meeting: "Weekly",
    founded: 2015,
    image_color: "#A855F7",
    icon: "🎵",
    tagline: "Play. Perform. Inspire.",
    fullDescription: "The Music Club is a community of musicians and music lovers. We organize weekly jam sessions, live concerts, and music theory workshops. From rock and jazz to classical and folk, we embrace all genres. Whether you play an instrument, sing, or just love music, you'll find your rhythm here.",
    leadership: [{name: "Chris Martin", role: "Band Leader"}, {name: "Anna Bell", role: "Coordinator"}],
    upcomingEvents: ["Live Music Concert"]
  },
  {
    id: 11,
    name: "Gaming Guild",
    category: "Gaming",
    description: "Level up together. E-sports tournaments, LAN parties, and gaming strategy sessions for all platforms.",
    members: 201,
    activity: "Very Active",
    meeting: "Weekly",
    founded: 2020,
    image_color: "#EF4444",
    icon: "🎮",
    tagline: "Play. Compete. Dominate.",
    fullDescription: "The Gaming Guild is the largest gaming community on campus. We organize e-sports tournaments, LAN parties, and gaming strategy sessions. From PC and console games to mobile gaming, we cover all platforms. Join us for competitive play or casual gaming sessions with fellow enthusiasts.",
    leadership: [{name: "Jake Thompson", role: "Guild Master"}, {name: "Sarah Connor", role: "Tournament Organizer"}],
    upcomingEvents: ["E-Sports Tournament"]
  },
  {
    id: 12,
    name: "Debate Society",
    category: "Academic",
    description: "Sharpen your arguments, broaden your perspective. Parliamentary debates, MUNs, and public speaking workshops.",
    members: 87,
    activity: "Active",
    meeting: "Weekly",
    founded: 2017,
    image_color: "#DC2626",
    icon: "🗣️",
    tagline: "Argue. Persuade. Win.",
    fullDescription: "The Debate Society develops critical thinking and public speaking skills. We organize parliamentary debates, Model United Nations conferences, and public speaking workshops. Our members have won numerous inter-college debate competitions and we continue to train the next generation of orators.",
    leadership: [{name: "Victoria Holmes", role: "President"}, {name: "Robert Johnson", role: "Training Coordinator"}],
    upcomingEvents: ["Model United Nations"]
  },
  {
    id: 13,
    name: "Social Service Club",
    category: "Social Service",
    description: "Be the change you wish to see. Community outreach, teaching underprivileged children, and blood donation drives.",
    members: 156,
    activity: "Active",
    meeting: "Monthly",
    founded: 2016,
    image_color: "#059669",
    icon: "🤝",
    tagline: "Serve. Impact. Transform.",
    fullDescription: "The Social Service Club is dedicated to making a positive impact in our community. We organize outreach programs, teach underprivileged children, conduct blood donation drives, and support various social causes. Join us to make a real difference in people's lives.",
    leadership: [{name: "Grace Williams", role: "President"}, {name: "John Davis", role: "Outreach Coordinator"}],
    upcomingEvents: []
  },
  {
    id: 14,
    name: "AI & ML Club",
    category: "Technology",
    description: "Explore artificial intelligence and machine learning. Research projects, workshops, and kaggle competitions.",
    members: 178,
    activity: "Very Active",
    meeting: "Weekly",
    founded: 2020,
    image_color: "#3B82F6",
    icon: "🧠",
    tagline: "Learn. Research. Innovate.",
    fullDescription: "The AI & ML Club explores the cutting edge of artificial intelligence and machine learning. We conduct research projects, organize workshops on deep learning and neural networks, and participate in Kaggle competitions. Join us to be at the forefront of AI innovation.",
    leadership: [{name: "Dr. Alan Turing", role: "Faculty Advisor"}, {name: "Ada Lovelace", role: "Student Lead"}],
    upcomingEvents: []
  },
  {
    id: 15,
    name: "Fitness Club",
    category: "Sports",
    description: "Your health, our priority. Group workouts, yoga sessions, nutrition guidance, and fitness challenges.",
    members: 92,
    activity: "Very Active",
    meeting: "Daily",
    founded: 2018,
    image_color: "#F59E0B",
    icon: "💪",
    tagline: "Train. Grow. Thrive.",
    fullDescription: "The Fitness Club promotes health and wellness on campus. We organize group workouts, yoga sessions, and provide nutrition guidance. Our fitness challenges keep members motivated and our community supports each other in achieving fitness goals. All fitness levels welcome!",
    leadership: [{name: "Mike Tyson", role: "Fitness Trainer"}, {name: "Jane Foster", role: "Yoga Instructor"}],
    upcomingEvents: []
  }
];

const eventsData = [
  {
    id: 1,
    title: "Hackathon 2025",
    club: "Coding Club",
    date: "2025-11-15",
    time: "09:00 AM",
    location: "Computer Science Building",
    category: "Technology",
    description: "24-hour coding marathon with exciting prizes and industry mentors"
  },
  {
    id: 2,
    title: "Annual Dance Showcase",
    club: "Dance Society",
    date: "2025-11-20",
    time: "06:00 PM",
    location: "Auditorium",
    category: "Arts & Culture",
    description: "A spectacular evening of diverse dance performances"
  },
  {
    id: 3,
    title: "Campus Plantation Drive",
    club: "Environmental Club",
    date: "2025-11-08",
    time: "07:00 AM",
    location: "Main Campus",
    category: "Social Service",
    description: "Join us in planting 500 trees across campus"
  },
  {
    id: 4,
    title: "Photography Exhibition",
    club: "Photography Club",
    date: "2025-11-25",
    time: "10:00 AM",
    location: "Art Gallery",
    category: "Arts & Culture",
    description: "Showcase of student photography from the semester"
  },
  {
    id: 5,
    title: "Startup Pitch Competition",
    club: "Entrepreneurship Cell",
    date: "2025-11-18",
    time: "02:00 PM",
    location: "Business Building",
    category: "Entrepreneurship",
    description: "Present your startup idea and win funding"
  },
  {
    id: 6,
    title: "Street Play - Social Awareness",
    club: "Drama Society",
    date: "2025-11-12",
    time: "05:00 PM",
    location: "Central Plaza",
    category: "Arts & Culture",
    description: "Powerful performance on environmental conservation"
  },
  {
    id: 7,
    title: "Robo Wars Competition",
    club: "Robotics Club",
    date: "2025-11-22",
    time: "11:00 AM",
    location: "Engineering Lab",
    category: "Technology",
    description: "Battle of the bots - may the best robot win"
  },
  {
    id: 8,
    title: "Inter-College Basketball Match",
    club: "Basketball Team",
    date: "2025-11-10",
    time: "04:00 PM",
    location: "Sports Complex",
    category: "Sports",
    description: "Championship match against rival college"
  },
  {
    id: 9,
    title: "Poetry Slam Night",
    club: "Literary Society",
    date: "2025-11-16",
    time: "07:00 PM",
    location: "Student Center",
    category: "Literature",
    description: "Express yourself through spoken word poetry"
  },
  {
    id: 10,
    title: "Live Music Concert",
    club: "Music Club",
    date: "2025-11-23",
    time: "06:30 PM",
    location: "Open Air Theatre",
    category: "Music",
    description: "Evening of live performances by student bands"
  },
  {
    id: 11,
    title: "E-Sports Tournament",
    club: "Gaming Guild",
    date: "2025-11-14",
    time: "12:00 PM",
    location: "Gaming Arena",
    category: "Gaming",
    description: "Multiplayer gaming championship with prizes"
  },
  {
    id: 12,
    title: "Model United Nations",
    club: "Debate Society",
    date: "2025-11-19",
    time: "09:00 AM",
    location: "Conference Hall",
    category: "Academic",
    description: "3-day MUN conference on global issues"
  }
];

const categoriesData = [
  { name: "Academic", icon: "📚", count: 2 },
  { name: "Technology", icon: "💻", count: 4 },
  { name: "Arts & Culture", icon: "🎨", count: 3 },
  { name: "Sports", icon: "⚽", count: 2 },
  { name: "Social Service", icon: "🤝", count: 2 },
  { name: "Entrepreneurship", icon: "💡", count: 1 },
  { name: "Literature", icon: "📖", count: 1 },
  { name: "Music", icon: "🎵", count: 1 },
  { name: "Gaming", icon: "🎮", count: 1 }
];

const statistics = {
  total_clubs: 15,
  total_members: 1758,
  upcoming_events: 12,
  active_communities: 8
};

// State management
let currentPage = 'home';
let selectedFilters = {
  categories: [],
  activity: [],
  meeting: [],
  size: []
};
let searchQuery = '';
let sortBy = 'popularity';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeSearch();
  initializeModal();
  loadPage('home');
});

// Navigation
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinksContainer = document.getElementById('navLinks');
  const logoElement = document.querySelector('.nav-logo');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      loadPage(page);
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      navLinksContainer.classList.remove('mobile-active');
    });
  });

  mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('mobile-active');
  });

  logoElement.addEventListener('click', () => {
    loadPage('home');
    navLinks.forEach(l => l.classList.remove('active'));
    navLinks[0].classList.add('active');
  });
}

// Search
function initializeSearch() {
  const searchBtn = document.getElementById('searchBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');

  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    searchInput.focus();
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
      searchInput.value = '';
    }
  });

  searchInput.addEventListener('input', (e) => {
    handleSearch(e.target.value);
  });
}

function handleSearch(query) {
  const searchResults = document.getElementById('searchResults');
  if (!query) {
    searchResults.innerHTML = '';
    return;
  }

  const results = [];
  
  // Search clubs
  clubsData.forEach(club => {
    if (club.name.toLowerCase().includes(query.toLowerCase()) ||
        club.category.toLowerCase().includes(query.toLowerCase()) ||
        club.description.toLowerCase().includes(query.toLowerCase())) {
      results.push({ type: 'club', data: club });
    }
  });

  // Search events
  eventsData.forEach(event => {
    if (event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.club.toLowerCase().includes(query.toLowerCase()) ||
        event.category.toLowerCase().includes(query.toLowerCase())) {
      results.push({ type: 'event', data: event });
    }
  });

  // Display results
  if (results.length === 0) {
    searchResults.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--color-text-secondary);">No results found</div>';
    return;
  }

  searchResults.innerHTML = results.map(result => {
    if (result.type === 'club') {
      return `
        <div class="search-result-item" onclick="viewClubDetail(${result.data.id})">
          <div class="search-result-title">${result.data.name}</div>
          <div class="search-result-meta">${result.data.category} · ${result.data.members} members</div>
        </div>
      `;
    } else {
      return `
        <div class="search-result-item">
          <div class="search-result-title">${result.data.title}</div>
          <div class="search-result-meta">${result.data.club} · ${formatDate(result.data.date)}</div>
        </div>
      `;
    }
  }).join('');
}

// Modal
function initializeModal() {
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modalClose');

  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

function showModal(title, content, actions = []) {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');

  let actionsHTML = '';
  if (actions.length > 0) {
    actionsHTML = `
      <div class="modal-actions">
        ${actions.map(action => `<button class="btn ${action.class}" onclick="${action.onclick}">${action.text}</button>`).join('')}
      </div>
    `;
  }

  modalBody.innerHTML = `
    <h2 class="modal-title">${title}</h2>
    <div class="modal-text">${content}</div>
    ${actionsHTML}
  `;

  modal.classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

// Page Loading
function loadPage(page) {
  currentPage = page;
  const mainContent = document.getElementById('mainContent');
  
  // Smooth scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch(page) {
    case 'home':
      mainContent.innerHTML = renderHomePage();
      break;
    case 'discover':
      mainContent.innerHTML = renderDiscoverPage();
      attachDiscoverEventListeners();
      break;
    case 'events':
      mainContent.innerHTML = renderEventsPage();
      break;
    case 'for-admins':
      mainContent.innerHTML = renderAdminsPage();
      break;
    case 'about':
      mainContent.innerHTML = renderAboutPage();
      break;
  }
}

// Home Page
function renderHomePage() {
  const featuredClubs = clubsData.slice(0, 4);
  
  return `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Discover Your Campus Community</h1>
        <p class="hero-subtitle">Connect with clubs, find your passion, and make lasting memories</p>
        <div class="hero-search">
          <div class="search-box">
            <input type="text" placeholder="Search for clubs or events..." id="heroSearchInput">
            <button class="btn btn--primary" onclick="document.getElementById('searchBtn').click()">Search</button>
          </div>
        </div>
        <div class="hero-actions">
          <button class="btn btn--primary btn--lg" onclick="loadPage('discover')">Explore Clubs</button>
          <button class="btn btn--secondary btn--lg" onclick="loadPage('for-admins')">Start a Club</button>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="stats-container">
        <div class="stat-card">
          <div class="stat-number">${statistics.total_clubs}+</div>
          <div class="stat-label">Active Clubs</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${statistics.total_members.toLocaleString()}+</div>
          <div class="stat-label">Student Members</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${statistics.upcoming_events}+</div>
          <div class="stat-label">Upcoming Events</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${statistics.active_communities}+</div>
          <div class="stat-label">Communities</div>
        </div>
      </div>
    </section>

    <!-- Featured Clubs -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Featured Clubs</h2>
        <p class="section-subtitle">Most active and popular clubs on campus</p>
      </div>
      <div class="container">
        <div class="cards-grid">
          ${featuredClubs.map(club => renderClubCard(club)).join('')}
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="section" style="background: var(--color-surface);">
      <div class="section-header">
        <h2 class="section-title">Explore by Category</h2>
        <p class="section-subtitle">Find clubs that match your interests</p>
      </div>
      <div class="container">
        <div class="categories-grid">
          ${categoriesData.map(category => `
            <div class="category-card" onclick="filterByCategory('${category.name}')">
              <div class="category-icon">${category.icon}</div>
              <div class="category-name">${category.name}</div>
              <div class="category-count">${category.count} clubs</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section">
      <div class="container" style="text-align: center; max-width: 800px;">
        <h2 class="section-title mb-16">Ready to Get Started?</h2>
        <p class="section-subtitle mb-32">Join a club today and become part of our vibrant campus community. Whether you're looking to learn new skills, meet like-minded people, or pursue your passions, there's a club for everyone.</p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn--primary btn--lg" onclick="loadPage('discover')">Browse All Clubs</button>
          <button class="btn btn--outline btn--lg" onclick="loadPage('events')">View Events Calendar</button>
        </div>
      </div>
    </section>
  `;
}

// Discover Page
function renderDiscoverPage() {
  const filteredClubs = getFilteredClubs();
  
  return `
    <div class="discovery-container">
      <aside class="filters-sidebar">
        <div class="filter-section">
          <h3 class="filter-title">Categories</h3>
          <div class="filter-options" id="categoryFilters">
            ${categoriesData.map(cat => `
              <div class="filter-option">
                <input type="checkbox" id="cat-${cat.name}" value="${cat.name}">
                <label for="cat-${cat.name}">${cat.icon} ${cat.name}</label>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="filter-section">
          <h3 class="filter-title">Activity Level</h3>
          <div class="filter-options" id="activityFilters">
            <div class="filter-option">
              <input type="checkbox" id="act-very-active" value="Very Active">
              <label for="act-very-active">Very Active</label>
            </div>
            <div class="filter-option">
              <input type="checkbox" id="act-active" value="Active">
              <label for="act-active">Active</label>
            </div>
            <div class="filter-option">
              <input type="checkbox" id="act-moderate" value="Moderate">
              <label for="act-moderate">Moderate</label>
            </div>
          </div>
        </div>

        <div class="filter-section">
          <h3 class="filter-title">Meeting Frequency</h3>
          <div class="filter-options" id="meetingFilters">
            <div class="filter-option">
              <input type="checkbox" id="meet-daily" value="Daily">
              <label for="meet-daily">Daily</label>
            </div>
            <div class="filter-option">
              <input type="checkbox" id="meet-weekly" value="Weekly">
              <label for="meet-weekly">Weekly</label>
            </div>
            <div class="filter-option">
              <input type="checkbox" id="meet-biweekly" value="Bi-weekly">
              <label for="meet-biweekly">Bi-weekly</label>
            </div>
            <div class="filter-option">
              <input type="checkbox" id="meet-monthly" value="Monthly">
              <label for="meet-monthly">Monthly</label>
            </div>
          </div>
        </div>

        <button class="btn btn--secondary btn--full" onclick="clearFilters()">Clear Filters</button>
      </aside>

      <main class="discovery-main">
        <div class="discovery-header">
          <h1 class="discovery-title">Discover Clubs</h1>
          <div class="sort-controls">
            <label for="sortSelect" style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Sort by:</label>
            <select id="sortSelect" class="sort-select">
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="active">Most Active</option>
              <option value="name">A-Z</option>
            </select>
          </div>
        </div>
        <div class="cards-grid" id="clubsGrid">
          ${filteredClubs.map(club => renderClubCard(club)).join('')}
        </div>
        ${filteredClubs.length === 0 ? '<div style="text-align: center; padding: 48px; color: var(--color-text-secondary);">No clubs match your filters. Try adjusting your criteria.</div>' : ''}
      </main>
    </div>
  `;
}

function attachDiscoverEventListeners() {
  // Category filters
  document.querySelectorAll('#categoryFilters input').forEach(input => {
    input.addEventListener('change', updateFilters);
  });

  // Activity filters
  document.querySelectorAll('#activityFilters input').forEach(input => {
    input.addEventListener('change', updateFilters);
  });

  // Meeting filters
  document.querySelectorAll('#meetingFilters input').forEach(input => {
    input.addEventListener('change', updateFilters);
  });

  // Sort select
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortBy = e.target.value;
    updateFilters();
  });
}

function updateFilters() {
  // Get selected categories
  selectedFilters.categories = Array.from(document.querySelectorAll('#categoryFilters input:checked')).map(i => i.value);
  selectedFilters.activity = Array.from(document.querySelectorAll('#activityFilters input:checked')).map(i => i.value);
  selectedFilters.meeting = Array.from(document.querySelectorAll('#meetingFilters input:checked')).map(i => i.value);

  // Update display
  const filteredClubs = getFilteredClubs();
  document.getElementById('clubsGrid').innerHTML = filteredClubs.map(club => renderClubCard(club)).join('');
  
  if (filteredClubs.length === 0) {
    document.getElementById('clubsGrid').innerHTML = '<div style="text-align: center; padding: 48px; color: var(--color-text-secondary); grid-column: 1 / -1;">No clubs match your filters. Try adjusting your criteria.</div>';
  }
}

function getFilteredClubs() {
  let filtered = [...clubsData];

  // Apply category filter
  if (selectedFilters.categories.length > 0) {
    filtered = filtered.filter(club => selectedFilters.categories.includes(club.category));
  }

  // Apply activity filter
  if (selectedFilters.activity.length > 0) {
    filtered = filtered.filter(club => selectedFilters.activity.includes(club.activity));
  }

  // Apply meeting filter
  if (selectedFilters.meeting.length > 0) {
    filtered = filtered.filter(club => selectedFilters.meeting.includes(club.meeting));
  }

  // Apply sorting
  switch(sortBy) {
    case 'popularity':
      filtered.sort((a, b) => b.members - a.members);
      break;
    case 'newest':
      filtered.sort((a, b) => b.founded - a.founded);
      break;
    case 'active':
      filtered.sort((a, b) => {
        const activityOrder = { 'Very Active': 3, 'Active': 2, 'Moderate': 1 };
        return activityOrder[b.activity] - activityOrder[a.activity];
      });
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return filtered;
}

function clearFilters() {
  selectedFilters = {
    categories: [],
    activity: [],
    meeting: [],
    size: []
  };
  sortBy = 'popularity';
  document.querySelectorAll('.filter-option input').forEach(input => input.checked = false);
  document.getElementById('sortSelect').value = 'popularity';
  updateFilters();
}

function filterByCategory(category) {
  loadPage('discover');
  setTimeout(() => {
    const checkbox = document.getElementById(`cat-${category}`);
    if (checkbox) {
      checkbox.checked = true;
      updateFilters();
    }
  }, 100);
}

// Club Card
function renderClubCard(club) {
  return `
    <div class="club-card" onclick="viewClubDetail(${club.id})">
      <div class="club-card-image" style="background: ${club.image_color};">
        <span style="font-size: 64px;">${club.icon}</span>
      </div>
      <div class="club-card-body">
        <div class="club-card-header">
          <div>
            <h3 class="club-card-title">${club.name}</h3>
            <span class="badge">${club.category}</span>
          </div>
        </div>
        <p class="club-card-description">${club.description}</p>
        <div class="club-card-meta">
          <span>👥 ${club.members} members</span>
          <span>📅 ${club.meeting}</span>
        </div>
        <div class="club-card-footer">
          <div class="activity-indicator">
            <span class="activity-dot"></span>
            <span>${club.activity}</span>
          </div>
          <button class="btn btn--sm btn--primary" onclick="event.stopPropagation(); joinClub(${club.id})">Join</button>
        </div>
      </div>
    </div>
  `;
}

// Club Detail Page
function viewClubDetail(clubId) {
  const club = clubsData.find(c => c.id === clubId);
  if (!club) return;

  const searchOverlay = document.getElementById('searchOverlay');
  searchOverlay.classList.remove('active');

  const mainContent = document.getElementById('mainContent');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const clubEvents = eventsData.filter(e => e.club === club.name);

  mainContent.innerHTML = `
    <div class="club-detail">
      <div class="club-banner" style="background: ${club.image_color};">
        <span style="font-size: 96px;">${club.icon}</span>
      </div>

      <div class="club-header">
        <div class="club-logo" style="background: ${club.image_color};">
          <span>${club.icon}</span>
        </div>
        <div class="club-info">
          <h1 class="club-name">${club.name}</h1>
          <p class="club-tagline">${club.tagline}</p>
          <div class="club-badges">
            <span class="badge">${club.category}</span>
            <span class="badge" style="background: var(--color-bg-2); color: var(--color-warning);">${club.activity}</span>
            <span class="badge" style="background: var(--color-bg-3); color: var(--color-success);">Meets ${club.meeting}</span>
          </div>
          <div class="club-stats">
            <div class="club-stat">
              <div class="club-stat-number">${club.members}</div>
              <div class="club-stat-label">Members</div>
            </div>
            <div class="club-stat">
              <div class="club-stat-number">${clubEvents.length}</div>
              <div class="club-stat-label">Events</div>
            </div>
            <div class="club-stat">
              <div class="club-stat-number">${club.founded}</div>
              <div class="club-stat-label">Founded</div>
            </div>
          </div>
          <div class="club-actions">
            <button class="btn btn--primary btn--lg" onclick="joinClub(${club.id})">Join Club</button>
            <button class="btn btn--secondary btn--lg" onclick="followClub(${club.id})">Follow</button>
          </div>
        </div>
      </div>

      <div class="club-content">
        <div class="content-section">
          <h2 class="content-section-title">About ${club.name}</h2>
          <p class="content-section-text">${club.fullDescription}</p>
        </div>

        ${club.leadership.length > 0 ? `
        <div class="content-section">
          <h2 class="content-section-title">Leadership Team</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px;">
            ${club.leadership.map(leader => `
              <div style="text-align: center;">
                <div style="width: 80px; height: 80px; border-radius: 50%; background: ${club.image_color}; margin: 0 auto 12px; display: flex; align-items: center; justify-content: center; font-size: 32px;">${club.icon}</div>
                <div style="font-weight: 600; margin-bottom: 4px;">${leader.name}</div>
                <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${leader.role}</div>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        ${clubEvents.length > 0 ? `
        <div class="content-section">
          <h2 class="content-section-title">Upcoming Events</h2>
          <div class="events-grid">
            ${clubEvents.map(event => renderEventCard(event)).join('')}
          </div>
        </div>
        ` : ''}

        <div class="content-section">
          <h2 class="content-section-title">Contact Information</h2>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">📧</span>
              <span>${club.name.toLowerCase().replace(/ /g, '')}@college.edu</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">📍</span>
              <span>Student Activities Center, Room ${100 + club.id}</span>
            </div>
            <div style="display: flex; gap: 12px; margin-top: 8px;">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">🐦</a>
              <a href="#" class="social-link">📷</a>
            </div>
          </div>
        </div>
      </div>

      <div style="text-align: center; margin-top: 48px;">
        <button class="btn btn--outline" onclick="loadPage('discover')">← Back to All Clubs</button>
      </div>
    </div>
  `;
}

function joinClub(clubId) {
  const club = clubsData.find(c => c.id === clubId);
  showModal(
    `Join ${club.name}`,
    `You're about to join ${club.name}! As a member, you'll receive updates about events, meetings, and club activities. You can manage your memberships from your profile.`,
    [
      { text: 'Cancel', class: 'btn--outline', onclick: 'closeModal()' },
      { text: 'Confirm', class: 'btn--primary', onclick: `confirmJoin(${clubId})` }
    ]
  );
}

function confirmJoin(clubId) {
  const club = clubsData.find(c => c.id === clubId);
  club.members++;
  closeModal();
  showModal(
    'Success! 🎉',
    `Welcome to ${club.name}! You'll receive an email with more information about upcoming meetings and events.`,
    [{ text: 'Great!', class: 'btn--primary', onclick: 'closeModal()' }]
  );
}

function followClub(clubId) {
  const club = clubsData.find(c => c.id === clubId);
  showModal(
    'Following Club',
    `You're now following ${club.name}! You'll receive notifications about major events and announcements.`,
    [{ text: 'OK', class: 'btn--primary', onclick: 'closeModal()' }]
  );
}

// Events Page
function renderEventsPage() {
  const sortedEvents = [...eventsData].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  return `
    <div class="calendar-container">
      <div class="calendar-header">
        <h1 class="calendar-title">Events Calendar</h1>
        <div class="view-toggle">
          <button class="toggle-btn active">List View</button>
          <button class="toggle-btn">Calendar View</button>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title mb-24">Upcoming Events</h2>
        <div class="events-grid">
          ${sortedEvents.map(event => renderEventCard(event)).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderEventCard(event) {
  const date = new Date(event.date);
  const day = date.getDate();
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const club = clubsData.find(c => c.name === event.club);

  return `
    <div class="event-card">
      <div class="event-card-header" style="background: ${club ? club.image_color : '#2563EB'};">
        <div class="event-date">${day}</div>
        <div class="event-month">${month.toUpperCase()}</div>
      </div>
      <div class="event-card-body">
        <h3 class="event-title">${event.title}</h3>
        <div class="event-club">${event.club}</div>
        <div class="event-details">
          <div>🕐 ${event.time}</div>
          <div>📍 ${event.location}</div>
        </div>
        <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: 16px;">${event.description}</p>
        <button class="btn btn--primary btn--sm btn--full" onclick="registerForEvent(${event.id})">Register</button>
      </div>
    </div>
  `;
}

function registerForEvent(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  showModal(
    'Register for Event',
    `You're registering for ${event.title}. You'll receive a confirmation email with event details and a calendar invite.`,
    [
      { text: 'Cancel', class: 'btn--outline', onclick: 'closeModal()' },
      { text: 'Confirm', class: 'btn--primary', onclick: `confirmRegistration(${eventId})` }
    ]
  );
}

function confirmRegistration(eventId) {
  const event = eventsData.find(e => e.id === eventId);
  closeModal();
  showModal(
    'Registration Confirmed! 🎉',
    `You're all set for ${event.title}! Check your email for event details and add it to your calendar.`,
    [{ text: 'Great!', class: 'btn--primary', onclick: 'closeModal()' }]
  );
}

// For Admins Page
function renderAdminsPage() {
  return `
    <div class="admin-hero">
      <div class="hero-content">
        <h1 class="hero-title">For Club Admins</h1>
        <p class="hero-subtitle">Manage your club, engage members, and grow your community</p>
      </div>
    </div>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Platform Features</h2>
        <p class="section-subtitle">Everything you need to manage your club effectively</p>
      </div>
      <div class="container">
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">📝</div>
            <h3 class="feature-title">Club Profile</h3>
            <p class="feature-description">Create and customize your club's profile with description, images, and contact information</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📅</div>
            <h3 class="feature-title">Event Management</h3>
            <p class="feature-description">Post events, manage registrations, and send reminders to members</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">👥</div>
            <h3 class="feature-title">Member Tools</h3>
            <p class="feature-description">Track membership, communicate with members, and manage permissions</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3 class="feature-title">Analytics</h3>
            <p class="feature-description">View insights on member engagement, event attendance, and club growth</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💬</div>
            <h3 class="feature-title">Communication</h3>
            <p class="feature-description">Send announcements, newsletters, and direct messages to your members</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3 class="feature-title">Target Audience</h3>
            <p class="feature-description">Reach the right students with category tags and interest-based filtering</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background: var(--color-surface);">
      <div class="container" style="max-width: 800px; text-align: center;">
        <h2 class="section-title mb-16">Ready to Create Your Club?</h2>
        <p class="section-subtitle mb-32">Starting a club is easy! Fill out a simple form, get approved by the student activities office, and start building your community. We'll guide you through every step.</p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn--primary btn--lg" onclick="showCreateClubForm()">Create Club Profile</button>
          <button class="btn btn--outline btn--lg">View Guidelines</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Frequently Asked Questions</h2>
      </div>
      <div class="container" style="max-width: 800px;">
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div class="content-section">
            <h3 style="font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); margin-bottom: 12px;">How do I start a new club?</h3>
            <p class="content-section-text">Fill out the club creation form, submit it for approval, and once approved, you can start recruiting members and posting events.</p>
          </div>
          <div class="content-section">
            <h3 style="font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); margin-bottom: 12px;">What are the requirements for a club?</h3>
            <p class="content-section-text">You need at least 10 founding members, a faculty advisor, and a clear mission statement. Your club must align with college values and policies.</p>
          </div>
          <div class="content-section">
            <h3 style="font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); margin-bottom: 12px;">How do I promote my club?</h3>
            <p class="content-section-text">Use category tags, post engaging events, maintain an active profile, and participate in club fairs. Our platform helps you reach interested students automatically.</p>
          </div>
          <div class="content-section">
            <h3 style="font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); margin-bottom: 12px;">Can I manage multiple clubs?</h3>
            <p class="content-section-text">Yes! You can be an admin of multiple clubs. Each club has its own dashboard and management tools.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function showCreateClubForm() {
  showModal(
    'Create Your Club',
    `To create a club, please contact the Student Activities Office or email studentactivities@college.edu with your club proposal. You'll need:<br><br>
    • Club name and description<br>
    • List of founding members (minimum 10)<br>
    • Faculty advisor information<br>
    • Mission statement and planned activities<br><br>
    Once approved, we'll set up your club profile on the platform.`,
    [{ text: 'Got it!', class: 'btn--primary', onclick: 'closeModal()' }]
  );
}

// About Page
function renderAboutPage() {
  return `
    <section class="section">
      <div class="container" style="max-width: 800px;">
        <h1 class="section-title text-center mb-24">About Campus Clubs</h1>
        <div class="content-section">
          <h2 class="content-section-title">Our Mission</h2>
          <p class="content-section-text">Campus Clubs is a centralized platform designed to connect students with clubs and organizations that match their interests, passions, and goals. We believe that campus life extends beyond the classroom, and we're here to help students discover communities where they can grow, learn, and make lasting friendships.</p>
        </div>
        <div class="content-section">
          <h2 class="content-section-title">What We Offer</h2>
          <p class="content-section-text">Our platform makes it easy for students to discover clubs, register for events, and stay connected with their communities. For club leaders, we provide powerful tools to manage memberships, organize events, and reach the right audience. Whether you're looking to join a club or lead one, Campus Clubs has everything you need.</p>
        </div>
        <div class="content-section">
          <h2 class="content-section-title">Get Involved</h2>
          <p class="content-section-text">Ready to dive in? Browse our clubs, check out upcoming events, or start your own club. Campus life is what you make of it, and we're here to help you make it amazing.</p>
          <div style="display: flex; gap: 16px; margin-top: 24px; flex-wrap: wrap;">
            <button class="btn btn--primary" onclick="loadPage('discover')">Explore Clubs</button>
            <button class="btn btn--secondary" onclick="loadPage('for-admins')">Start a Club</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
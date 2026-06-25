// Portfolio Items
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  link: string;
  featured: boolean;
}

// Services
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  price?: string;
}

// Contact Messages
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: number;
}

// Portfolio Storage
export const portfolioStorage = {
  getAll: (): PortfolioItem[] => {
    const data = localStorage.getItem('portfolio');
    return data ? JSON.parse(data) : getDefaultPortfolio();
  },
  add: (item: PortfolioItem) => {
    const items = portfolioStorage.getAll();
    items.push(item);
    localStorage.setItem('portfolio', JSON.stringify(items));
  },
  update: (id: string, item: Partial<PortfolioItem>) => {
    const items = portfolioStorage.getAll();
    const index = items.findIndex((p) => p.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...item };
      localStorage.setItem('portfolio', JSON.stringify(items));
    }
  },
  delete: (id: string) => {
    const items = portfolioStorage.getAll();
    const filtered = items.filter((p) => p.id !== id);
    localStorage.setItem('portfolio', JSON.stringify(filtered));
  },
};

// Services Storage
export const servicesStorage = {
  getAll: (): Service[] => {
    const data = localStorage.getItem('services');
    return data ? JSON.parse(data) : getDefaultServices();
  },
  add: (item: Service) => {
    const items = servicesStorage.getAll();
    items.push(item);
    localStorage.setItem('services', JSON.stringify(items));
  },
  update: (id: string, item: Partial<Service>) => {
    const items = servicesStorage.getAll();
    const index = items.findIndex((s) => s.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...item };
      localStorage.setItem('services', JSON.stringify(items));
    }
  },
  delete: (id: string) => {
    const items = servicesStorage.getAll();
    const filtered = items.filter((s) => s.id !== id);
    localStorage.setItem('services', JSON.stringify(filtered));
  },
};

// Contact Messages Storage
export const messagesStorage = {
  getAll: (): ContactMessage[] => {
    const data = localStorage.getItem('contactMessages');
    return data ? JSON.parse(data) : [];
  },
  add: (message: ContactMessage) => {
    const messages = messagesStorage.getAll();
    messages.push(message);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
  },
  delete: (id: string) => {
    const messages = messagesStorage.getAll();
    const filtered = messages.filter((m) => m.id !== id);
    localStorage.setItem('contactMessages', JSON.stringify(filtered));
  },
};

// Default Data
function getDefaultPortfolio(): PortfolioItem[] {
  return [
    {
      id: '1',
      title: 'E-commerce Platform Redesign',
      description: 'Complete redesign and optimization of a major e-commerce platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&h=600&fit=crop',
      link: '#',
      featured: true,
    },
    {
      id: '2',
      title: 'Mobile App Development',
      description: 'Native iOS and Android application for fitness tracking',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
      link: '#',
      featured: true,
    },
    {
      id: '3',
      title: 'Brand Identity Design',
      description: 'Complete brand identity system for a startup',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      link: '#',
      featured: false,
    },
    {
      id: '4',
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for business intelligence',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      link: '#',
      featured: false,
    },
  ];
}

function getDefaultServices(): Service[] {
  return [
    {
      id: '1',
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies',
      icon: '🌐',
      benefits: ['Responsive Design', 'Fast Performance', 'SEO Optimized'],
      price: 'Custom',
    },
    {
      id: '2',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications',
      icon: '📱',
      benefits: ['iOS & Android', 'User Friendly', 'High Performance'],
      price: 'Custom',
    },
    {
      id: '3',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies',
      icon: '📊',
      benefits: ['SEO', 'Social Media', 'Content Marketing'],
      price: 'Custom',
    },
    {
      id: '4',
      title: 'Branding',
      description: 'Brand identity and design services',
      icon: '🎨',
      benefits: ['Logo Design', 'Brand Guidelines', 'Visual Identity'],
      price: 'Custom',
    },
    {
      id: '5',
      title: 'Business Consulting',
      description: 'Expert business strategy and consulting',
      icon: '💼',
      benefits: ['Strategy', 'Growth Planning', 'Optimization'],
      price: 'Custom',
    },
    {
      id: '6',
      title: 'E-commerce Solutions',
      description: 'Complete e-commerce platform setup and optimization',
      icon: '🛒',
      benefits: ['Store Setup', 'Payment Integration', 'Inventory Management'],
      price: 'Custom',
    },
  ];
}

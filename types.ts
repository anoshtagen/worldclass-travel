
export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}

export interface Theme {
  colors: ThemeColors;
}

export interface PageContent {
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  country: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string; // Could be an SVG path or a component name
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  imageUrl: string;
  content: string;
  category: string;
  tags: string[];
}

export interface SiteData {
  theme: Theme;
  pages: {
    home: PageContent;
    about: PageContent;
  };
  destinations: Destination[];
  services: Service[];
  blogPosts: BlogPost[];
}

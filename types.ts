
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Review {
  id: string;
  author: string;
  location?: string;
  date: string;
  rating: number;
  title: string;
  content: string;
  source: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  hours: string;
  yearsInBusiness: number;
  yearsWithYP: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  creationAt?: string;
  updatedAt?: string;
  category: Category;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  creationAt?: string;
  updatedAt?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
}

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Splash: undefined;
  Welcome: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  HomeStack: undefined;
  Discover: undefined;
  CartStack: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  ProductDetails: { product: Product };
};

export type CartStackParamList = {
  Cart: undefined;
  CheckoutShipping: undefined;
  CheckoutPayment: undefined;
  CheckoutConfirmation: undefined;
};

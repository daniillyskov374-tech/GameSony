
export enum ProductCategory {
  PS5 = "PS5",
  PS4 = "PS4",
  Subscription = "Подписки"
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  priceP2: number;
  priceP3: number;
  imageUrl: string;
}

export enum AccountType {
    P2 = "П2",
    P3 = "П3"
}

export interface CartItem {
  product: Product;
  type: AccountType;
  id: string; // Unique id for each cart item instance
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: string;
    title: string;
    content: string;
    publishedAt: bigint;
    author: string;
    imageUrl: string;
    excerpt: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface OrderItem {
    productId: string;
    quantity: bigint;
    price: bigint;
}
export interface Order {
    id: string;
    customerName: string;
    status: OrderStatus;
    total: bigint;
    items: Array<OrderItem>;
    customerEmail: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface ContactMessage {
    id: string;
    subject: string;
    name: string;
    email: string;
    message: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface ClassSession {
    id: string;
    title: string;
    duration: bigint;
    active: boolean;
    instructor: string;
    dayOfWeek: string;
    time: string;
    spotsAvailable: bigint;
    price: bigint;
    classType: string;
}
export interface Booking {
    id: string;
    status: BookingStatus;
    userName: string;
    userEmail: string;
    userId: string;
    classId: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Product {
    id: string;
    active: boolean;
    name: string;
    description: string;
    stockCount: bigint;
    imageUrl: string;
    category: string;
    price: bigint;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum OrderStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBlogPost(blogPost: BlogPost): Promise<void>;
    addClassSession(classSession: ClassSession): Promise<void>;
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(booking: Booking): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createOrder(order: Order): Promise<void>;
    deleteBlogPost(blogId: string): Promise<void>;
    deleteClassSession(classId: string): Promise<void>;
    deleteContactMessage(messageId: string): Promise<void>;
    deleteProduct(productId: string): Promise<void>;
    getBlogPosts(): Promise<Array<BlogPost>>;
    getBookings(): Promise<Array<Booking>>;
    getCallerUserRole(): Promise<UserRole>;
    getClassSessions(): Promise<Array<ClassSession>>;
    getContactMessages(): Promise<Array<ContactMessage>>;
    getOrders(): Promise<Array<Order>>;
    getProducts(): Promise<Array<Product>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitContactMessage(contactMessage: ContactMessage): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateBlogPost(blogPost: BlogPost): Promise<void>;
    updateBookingStatus(bookingId: string, status: BookingStatus): Promise<void>;
    updateClassSession(classSession: ClassSession): Promise<void>;
    updateOrderStatus(orderId: string, status: OrderStatus): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}

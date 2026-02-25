import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MealPlan {
    meals: Array<DayMeal>;
    weekOf: Time;
}
export interface Meal {
    id: bigint;
    fat: bigint;
    carbs: bigint;
    calories: bigint;
    name: string;
    prepTime: string;
    mealType: string;
    protein: bigint;
}
export interface DayMeal {
    day: bigint;
    breakfast?: bigint;
    lunch?: bigint;
    snacks: Array<bigint>;
    dinner?: bigint;
}
export type Time = bigint;
export interface ShoppingListItem {
    name: string;
    purchased: boolean;
    quantity: string;
    category: string;
}
export interface ChatMessage {
    id: bigint;
    sender: string;
    message: string;
    timestamp: Time;
}
export interface ProgressEntry {
    fat: bigint;
    weight: number;
    carbs: bigint;
    date: Time;
    calories: bigint;
    notes: string;
    protein: bigint;
}
export interface UserProfile {
    dietaryPreferences: string;
    name: string;
    avatarColor: string;
    emailDisplay: string;
    notificationPrefs: {
        push: boolean;
        email: boolean;
    };
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addChatMessage(message: ChatMessage): Promise<void>;
    addMeal(meal: Meal): Promise<bigint>;
    addProgressEntry(entry: ProgressEntry): Promise<void>;
    addShoppingListItem(item: ShoppingListItem): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteAccount(): Promise<void>;
    getAllMeals(): Promise<Array<Meal>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getChatHistory(): Promise<Array<ChatMessage>>;
    getMealPlan(weekOf: Time): Promise<MealPlan | null>;
    getProgressEntries(): Promise<Array<ProgressEntry>>;
    getShoppingList(): Promise<Array<ShoppingListItem>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeShoppingListItem(index: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveMealPlan(weekOf: Time, plan: MealPlan): Promise<void>;
    updateShoppingListItem(index: bigint, item: ShoppingListItem): Promise<void>;
}

import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module ShoppingListItem {
    public func compare(a : ShoppingListItem, b : ShoppingListItem) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  // Types
  public type UserProfile = {
    name : Text;
    emailDisplay : Text;
    avatarColor : Text;
    dietaryPreferences : Text;
    notificationPrefs : {
      email : Bool;
      push : Bool;
    };
  };

  public type Meal = {
    id : Nat;
    name : Text;
    calories : Nat;
    protein : Nat;
    carbs : Nat;
    fat : Nat;
    prepTime : Text;
    mealType : Text;
  };

  public type MealPlan = {
    weekOf : Time.Time;
    meals : [DayMeal];
  };

  public type DayMeal = {
    day : Nat;
    breakfast : ?Nat;
    lunch : ?Nat;
    dinner : ?Nat;
    snacks : [Nat];
  };

  public type ProgressEntry = {
    date : Time.Time;
    weight : Float;
    calories : Nat;
    protein : Nat;
    carbs : Nat;
    fat : Nat;
    notes : Text;
  };

  public type ShoppingListItem = {
    name : Text;
    category : Text;
    quantity : Text;
    purchased : Bool;
  };

  public type ChatMessage = {
    id : Nat;
    timestamp : Time.Time;
    sender : Text;
    message : Text;
  };

  // State
  let userProfiles = Map.empty<Principal, UserProfile>();
  let mealPlans = Map.empty<Principal, Map.Map<Time.Time, MealPlan>>();
  let progressLogs = Map.empty<Principal, List.List<ProgressEntry>>();
  let shoppingLists = Map.empty<Principal, List.List<ShoppingListItem>>();
  let chatHistories = Map.empty<Principal, List.List<ChatMessage>>();
  var mealCounter = 0;
  let meals = Map.empty<Nat, Meal>();

  // Mixin Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func deleteAccount() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete their account");
    };
    userProfiles.remove(caller);
    mealPlans.remove(caller);
    progressLogs.remove(caller);
    shoppingLists.remove(caller);
    chatHistories.remove(caller);
  };

  // Meal Plan Management
  public query ({ caller }) func getMealPlan(weekOf : Time.Time) : async ?MealPlan {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get meal plans");
    };
    switch (mealPlans.get(caller)) {
      case (?userPlans) {
        userPlans.get(weekOf);
      };
      case (null) { null };
    };
  };

  public shared ({ caller }) func saveMealPlan(weekOf : Time.Time, plan : MealPlan) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save meal plans");
    };
    switch (mealPlans.get(caller)) {
      case (?userPlans) {
        userPlans.add(weekOf, plan);
      };
      case (null) {
        let newPlans = Map.empty<Time.Time, MealPlan>();
        newPlans.add(weekOf, plan);
        mealPlans.add(caller, newPlans);
      };
    };
  };

  // Shopping List Management
  public query ({ caller }) func getShoppingList() : async [ShoppingListItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get shopping lists");
    };
    switch (shoppingLists.get(caller)) {
      case (?list) { list.toArray().sort() };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func addShoppingListItem(item : ShoppingListItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add shopping list items");
    };
    let updatedList = switch (shoppingLists.get(caller)) {
      case (?list) { list };
      case (null) { List.empty<ShoppingListItem>() };
    };
    updatedList.add(item);
    shoppingLists.add(caller, updatedList);
  };

  public shared ({ caller }) func updateShoppingListItem(index : Nat, item : ShoppingListItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update shopping list items");
    };
    switch (shoppingLists.get(caller)) {
      case (?list) {
        let size = list.size();
        if (index >= size) {
          Runtime.trap("Index out of bounds");
        };
        let newList = List.empty<ShoppingListItem>();
        for (i in Nat.range(0, index)) {
          if (i < size - 1) {
            newList.add(list.at(i));
          };
        };
        newList.add(item);
        for (i in Nat.range(index + 1, size)) {
          if (i < size) {
            newList.add(list.at(i));
          };
        };
        shoppingLists.add(caller, newList);
      };
      case (null) { Runtime.trap("Shopping item not found") };
    };
  };

  public shared ({ caller }) func removeShoppingListItem(index : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove shopping list items");
    };
    switch (shoppingLists.get(caller)) {
      case (?list) {
        let size = list.size();
        if (index >= size) {
          Runtime.trap("Index out of bounds");
        };
        let newList = List.empty<ShoppingListItem>();
        for (i in Nat.range(0, index)) {
          if (i < size - 1) {
            newList.add(list.at(i));
          };
        };
        for (i in Nat.range(index + 1, size)) {
          if (i < size) {
            newList.add(list.at(i));
          };
        };
        shoppingLists.add(caller, newList);
      };
      case (null) { Runtime.trap("Shopping item not found") };
    };
  };

  // Progress Tracking Management
  public query ({ caller }) func getProgressEntries() : async [ProgressEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get progress entries");
    };
    switch (progressLogs.get(caller)) {
      case (?entries) { entries.toArray() };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func addProgressEntry(entry : ProgressEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add progress entries");
    };
    let updatedEntries = switch (progressLogs.get(caller)) {
      case (?entries) { entries };
      case (null) { List.empty<ProgressEntry>() };
    };
    updatedEntries.add(entry);
    progressLogs.add(caller, updatedEntries);
  };

  // Chat Management
  public query ({ caller }) func getChatHistory() : async [ChatMessage] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get chat history");
    };
    switch (chatHistories.get(caller)) {
      case (?messages) { messages.toArray() };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func addChatMessage(message : ChatMessage) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add chat messages");
    };
    let updatedMessages = switch (chatHistories.get(caller)) {
      case (?messages) { messages };
      case (null) { List.empty<ChatMessage>() };
    };
    updatedMessages.add(message);
    chatHistories.add(caller, updatedMessages);
  };

  // Backend Utilities - addMeal modifies the global meal catalog, admin only
  public shared ({ caller }) func addMeal(meal : Meal) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add meals to the catalog");
    };
    mealCounter += 1;
    meals.add(mealCounter, meal);
    mealCounter;
  };

  // getAllMeals reads the global meal catalog, available to authenticated users
  public query ({ caller }) func getAllMeals() : async [Meal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get meals");
    };
    meals.values().toArray();
  };
};

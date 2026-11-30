# Toilet Finder – Public Toilet Finder for Istanbul

**Toilet Finder** is a mobile application built with React Native, Expo, and TypeScript that helps tourists, commuters, and people with accessibility needs quickly locate trustworthy public toilets across Istanbul. Like a dedicated map for public restrooms, it shows entry fees (Free or TRY), accepted payment methods (`Istanbulkart`, `Bank Card`, `Cash`), opening hours, available cabin types (`Sit`, `Squat`, `Urinal`, `Wheelchair Accessible`), photos, and community verification status—all persisted locally on the device using SQLite.

---

## Tech Stack

- **Framework:** React Native with Expo (Expo Go compatible, SDK 58) & TypeScript
- **Navigation:** Expo Router (`expo-router`) with Bottom Tabs and Stack routes
- **Map:** `react-native-maps` (Istanbul map markers, mini-map previews, and full-screen pin picker)
- **Geolocation:** `expo-location` (user position & Haversine distance calculation)
- **Photos:** `expo-image-picker` (gallery & camera photo attachment)
- **Local Persistence:** `expo-sqlite` (`tuvalet_bul.db` — data survives app restarts)
- **State Management:** React Hooks & Context API (`AppContext` — no Redux)
- **Icons & Typography:** `@expo/vector-icons` (`Ionicons` & `FontAwesome`), **Unbounded** & **DM Sans** (`expo-font`)

---

## Setup & Run Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v22+ recommended)
- **Expo Go** app installed on your iOS or Android phone

### Installation & Start

1. Clone the repository and navigate into the project folder:
   ```bash
   git clone git@github.com:HiroshiMaulana015/ISToiletFinder.git
   cd istoilet_finder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npx expo start --clear
   ```

4. Scan the QR code displayed in the terminal using **Expo Go** on your phone.  
   *(On first launch, the SQLite database automatically creates its tables and seeds 10 realistic Istanbul toilets, sample community users, reviews, and confirmations.)*

---

## Key Features

- **Community Trust & Verification System (`utils/trust.ts`):**
  - Every toilet displays its average star rating, number of ratings, and user confirmation count.
  - A toilet earns the green **Verified** checkmark badge when it has **confirmations from at least 3 distinct users AND ratings from at least 2 distinct users**; otherwise it remains unverified.
  - Each user can confirm or rate a toilet only once (enforced both in UI logic and via `UNIQUE(toiletId, userId)` SQLite constraints), while existing ratings can be edited at any time.
- **Persistent Offline-First Storage (`db/database.ts` & `db/seed.ts`):**
  - All toilets, reviews, confirmations, and user profile updates are stored in a local SQLite database and persist across app restarts.
- **Shared Live Filtering (`Free`, `Accessible`, `Open now`):**
  - Filter buttons are shared across the Map and List tabs via `AppContext`, dynamically updating map markers and distance-sorted list results.
- **Thoughtful Edge-Case Handling:**
  - Gracefully handles denied GPS location permissions (falling back to central Istanbul coordinates with a retry banner), empty filter states, missing toilet photos, unsaved-change discard confirmations, and form validation errors.

---

## List of Screens

1. **Map Screen (`app/(tabs)/index.tsx`)**  
   Interactive map of Istanbul displaying custom markers (green = Open, red = Closed; outline when idle, enlarged filled badge when selected), a 500 m radius circle around the user's location, shared top filter buttons (`Open now`, `Free`, `Accessible`), a floating my-location button, and a dismissible slide-up summary card that hides the bottom tab bar while active.

2. **List Screen (`app/(tabs)/list.tsx`)**  
   Displays public toilets sorted from nearest to farthest using the Haversine formula, paired with the shared `Free`, `Accessible`, and `Open now` filters and a clear reset state when no toilets match.

3. **Toilet Detail Screen (`app/toilet/[id].tsx`)**  
   Full-bleed photo hero with floating back and edit buttons, a mini-map thumbnail, 5-star average rating visualization, unified facility details card (entry fee & payment methods, opening hours, cabin types with wheelchair icon, distance, description, and *Suggest an update*), always-visible *Rate this toilet* card, community reviews list, and bottom *Confirm toilet* & *Directions* actions.

4. **Add / Suggest an Update Screen (`app/(tabs)/add.tsx`)**  
   Split into a primary *Toilet details* card (name, address, interactive + full-screen map picker, Paid/Free switch with TRY price & payment checkboxes, 24/7 or rolling drum-wheel opening hours picker, and toilet types) and a collapsible *More details* card (gallery/camera photo picker and description), complete with validation, discard confirmation, and post-save Map focus + toast notification.

5. **Profile Screen (`app/(tabs)/profile.tsx`)**  
   Local user profile allowing display name customization (persisted in SQLite) alongside live contribution counts (*Toilets Added*, *Confirmations*, *Ratings*) and a quick-access list of toilets the user helped verify.

---

## Project Folder Structure

```text
istoilet_finder/
├── app/                        # Expo Router navigation & screens
│   ├── _layout.tsx             # Root Stack layout & AppProvider wrapper
│   ├── (tabs)/                 # Bottom tabs (Map, List, Add, Profile)
│   └── toilet/[id].tsx         # Toilet Detail screen
├── components/                 # Reusable UI components (ToiletCard, FilterBar, StarRating, Toast, RollingTimePickerModal, VerifiedBadge)
├── constants/                  # Centralized theme colors (#305CDE), sizes, spacing, and icon pairs
├── context/                    # AppContext state management (SQLite sync, GPS, shared filters, toast)
├── db/                         # SQLite schema/queries (database.ts) & initial Istanbul seed data (seed.ts)
├── types/                      # TypeScript interfaces for Toilet, Review, Confirmation, User, and Trust
└── utils/                      # Pure helpers: trust calculation, Haversine distance, opening hours, form validation
```

# Toilet Finder – Public Toilet Finder for Istanbul

**Toilet Finder** is a mobile application built with React Native, Expo, and TypeScript that helps tourists, commuters, and people with accessibility needs quickly locate trustworthy public toilets across Istanbul. Like a dedicated map for public restrooms, it shows entry fees (Free or TRY), accepted payment methods (`Istanbulkart`, `Bank Card`, `Cash`), opening hours, available cabin types (`Sit`, `Squat`, `Urinal`, `Wheelchair Accessible`), photos, and community verification status—all persisted locally on the device using SQLite.

---

## Tech Stack

- **Framework:** React Native with Expo (Expo Go compatible, SDK 58) & TypeScript
- **Navigation:** Expo Router (`expo-router`) with Bottom Tabs and Stack routes
- **Map:** `react-native-maps` (Istanbul map markers, mini-map previews, route polylines, and full-screen pin picker)
- **In-App Routing:** OpenRouteService (HeiGIT API `foot-walking` GeoJSON directions via `EXPO_PUBLIC_ORS_API_KEY`)
- **Geolocation:** `expo-location` (live GPS tracking, user position & Haversine distance calculation)
- **Open Data:** Official İBB Açık Veri (*Şehir Tuvaletleri Veri Seti*) seeded separately in `db/ibbSeed.ts`
- **Localization:** Offline-persisted bilingual **`EN` / `TR`** translations (`constants/translations.ts`, default `EN`)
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

3. *(Optional, for in-app walking navigation)* Create a `.env` file in the project root with your free [OpenRouteService / HeiGIT](https://openrouteservice.org/) API key:
   ```env
   EXPO_PUBLIC_ORS_API_KEY=your_api_key_here
   ```
   *(No credit card required. `.env` is ignored by Git.)*

4. Start the Expo development server:
   ```bash
   npx expo start --clear
   ```

5. Scan the QR code displayed in the terminal using **Expo Go** on your phone.  
   *(On first launch, the SQLite database automatically creates its tables and seeds both the original sample toilets from `db/seed.ts` and the official municipal toilets from `db/ibbSeed.ts` without duplicating records on restart.)*

---

## Key Features

- **Official İBB Open Data (`db/ibbSeed.ts`):**
  - Real public toilet locations from the **İBB Açık Veri** (*Şehir Tuvaletleri Veri Seti*) are stored in a dedicated seed file separate from the sample `db/seed.ts` data so official records are clearly distinguishable.
  - İBB entries carry the `"İBB"` verification badge and generalized community-editable defaults (`10 TL`, `İstanbulkart / Credit Card` turnstile gates, `09:00 – 21:00` or station operating hours for transit toilets) while preserving real dataset fields such as baby care rooms (`BAKIM_ODASI`).
- **In-App Walking Navigation (`utils/routing.ts` & `app/navigation/`):**
  - Uses **OpenRouteService** (`api.heigit.org/openrouteservice/v2/directions/foot-walking/geojson`) paired with live `expo-location` tracking to render street-following walking polylines, turn-by-turn guidance, remaining distance, ETA, and arrival detection inside the app—without requiring a paid Google Directions API key.
  - Keeps external maps (Google/Apple Maps) available as a secondary fallback option.
- **100% Offline Istanbul Toilet Guide (`app/guide.tsx`):**
  - Accessible both online (via Profile) and offline with zero network requests required.
  - Includes where to find toilets in Istanbul/Turkey (mosques, transit hubs, malls, petrol stations) and signs to recognize, a Turkish phrasebook, tips on who to ask, and a **Line-based public transport station availability checker** (`M1`, `M2`, `M4`, `T1`, `T4`, `Marmaray`, etc.).
- **Bilingual `EN` / `TR` Support (`constants/translations.ts`):**
  - App-wide English and Turkish localization (default: **`EN`**), persisted offline across restarts.
  - Includes a compact `EN | TR` toggle at the top-center of the opening page (`app/index.tsx`) and inside the Profile screen (`app/(tabs)/profile.tsx`), plus an explanation of the **İBB** abbreviation on the opening page when English is selected.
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

1. **Opening Screen (`app/index.tsx`)**  
   Welcome screen featuring the top-center **`EN | TR`** language switch, the primary **Near Me** action (navigates directly to the map even if location permission is denied), a subtle underlined **Continue without location** link (*Konum olmadan devam et*), and an English-only description explaining **İBB** at the bottom.

2. **Map Screen (`app/(tabs)/map.tsx`)**  
   Interactive map of Istanbul displaying custom markers (green = Open, red = Closed; outline when idle, enlarged filled badge when selected), a 500 m radius circle around the user's location, shared top filter buttons (`Open now`, `Free`, `Accessible`), a floating my-location button, and a dismissible slide-up summary card that hides the bottom tab bar while active.

3. **List Screen (`app/(tabs)/list.tsx`)**  
   Displays public toilets sorted from nearest to farthest using the Haversine formula, paired with the shared `Free`, `Accessible`, and `Open now` filters and a clear reset state when no toilets match.

4. **Nearby Screen (`app/nearby.tsx`)**  
   Quick view of toilets closest to the user's current position with direct navigation actions.

5. **In-App Navigation (`app/navigation/`)**  
   Live walking navigation view displaying the OpenRouteService route polyline, turn-by-turn instruction banner, remaining distance and walking ETA, recenter control, **End Navigation**, and an **External Map** fallback button.

6. **Offline Istanbul Guide (`app/guide.tsx`)**  
   Offline-first survival guide covering where to find toilets in Istanbul/Turkey, key signs, useful Turkish phrases, who to ask, and a simplified **Line filter** to check public transport station toilet availability.

7. **Toilet Detail Screen (`app/toilet/[id].tsx`)**  
   Full-bleed photo hero with floating back and edit buttons, a mini-map thumbnail, 5-star average rating visualization, unified facility details card (entry fee & payment methods, opening hours, cabin types with wheelchair icon, distance, description, and *Suggest an update*), always-visible *Rate this toilet* card, community reviews list, and bottom *Confirm toilet* & *Directions* actions.

8. **Add / Suggest an Update Screen (`app/(tabs)/add.tsx`)**  
   Split into a primary *Toilet details* card (name, address, interactive + full-screen map picker, Paid/Free switch with TRY price & payment checkboxes, 24/7 or rolling drum-wheel opening hours picker, and toilet types) and a collapsible *More details* card (gallery/camera photo picker and description), complete with validation, discard confirmation, and post-save Map focus + toast notification.

9. **Profile Screen (`app/(tabs)/profile.tsx`)**  
   Local user profile allowing display name customization (persisted in SQLite), an **`EN | TR`** language toggle, access to the **Istanbul Toilet Guide (Offline)**, live contribution counts (*Toilets Added*, *Confirmations*, *Ratings*), and a quick-access list of toilets the user helped verify.

---

## Project Folder Structure

```text
istoilet_finder/
├── app/                        # Expo Router navigation & screens
│   ├── _layout.tsx             # Root Stack layout & AppProvider wrapper
│   ├── index.tsx               # Opening screen (EN/TR switch, Near Me, Continue without location)
│   ├── guide.tsx               # 100% offline Istanbul toilet guide & station checker
│   ├── nearby.tsx              # Nearby toilets screen
│   ├── navigation/             # In-app walking navigation (OpenRouteService + GPS)
│   ├── (tabs)/                 # Bottom tabs (map, list, add, profile)
│   └── toilet/[id].tsx         # Toilet Detail screen
├── components/                 # Reusable UI components (ToiletCard, SwipeableToiletCard, FilterBar, FloatingTabBar, StarRating, Toast, RollingTimePickerModal, VerifiedBadge)
├── constants/                  # Centralized theme tokens (theme.ts) & EN/TR translations (translations.ts)
├── context/                    # AppContext state management (SQLite sync, language, GPS, shared filters, toast)
├── data/                       # Bundled static İBB station/guide lookup data
├── db/                         # SQLite schema/queries (database.ts), sample seed (seed.ts), & official İBB dataset (ibbSeed.ts)
├── types/                      # TypeScript interfaces for Toilet, Review, Confirmation, User, and Trust
└── utils/                      # Helpers: ORS routing, trust calculation, Haversine distance, opening hours, validation
```

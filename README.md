HEAD
# Chef's Menu Manager (Part 2 – first working version)

A React Native + TypeScript (Expo) app that lets the chef add and view menu items.
Built from the Part 1 wireframes: Home, Starters / Main Course / Dessert lists, Add New Item and Item view.

## Run it

```bash
npx create-expo-app@latest ChefsMenuManager --template blank-typescript
cd ChefsMenuManager

# navigation + image picker (expo install picks versions that match your Expo SDK)
npx expo install @react-navigation/native @react-navigation/native-stack \
  react-native-screens react-native-safe-area-context expo-image-picker

# copy App.tsx and the src/ folder from this zip over the generated project, then:
npx expo start
```

Scan the QR code with Expo Go (Android/iOS) or press `a` for an Android emulator.

## What's in the app

| Requirement | Where |
|---|---|
| Clear title, readable layout, consistent spacing | `src/theme.ts` (shared colours, spacing, font sizes), `HomeScreen.tsx` |
| Capture Dish Name, Description, Course, Price | `AddItemScreen.tsx` (two `TextInput`s, course selector chips, decimal-pad price field, optional photo) |
| Add multiple items / view all / auto-updating list | `MenuContext.tsx` holds the items; `CourseScreen.tsx` reads them, so the list refreshes the moment an item is saved. "View All Items" on Home shows every course together |
| Validation + error messages | `AddItemScreen.tsx` – every field required, name 2–60 chars, description 10–300 chars, course must be chosen, price must be a valid amount (> R 0, max 2 decimals). Errors show under each field, plus a summary banner |
| Success confirmation | Alert after saving: **Add another** (clears the form) or **Done** (returns to the menu) |
| Empty state | `EmptyState.tsx` – "No Starters yet / No menu items yet" with an "Add a menu item" button |

## Project structure

```
App.tsx                      navigation + providers
src/
  types.ts                   Course, MenuItem, route params
  theme.ts                   colours, spacing, shadows
  utils.ts                   price formatting / parsing
  context/MenuContext.tsx    in-memory menu state (useMenu hook)
  components/                AppButton, FormField, MenuItemCard, EmptyState
  screens/                   Home, Course, AddItem, ItemView
```

## Notes

- Items are stored in memory, so they reset when the app is closed. That is fine for this part; persistence can be added later.
- Editing, deleting, searching, filtering and statistics are intentionally left out (Final PoE).
- The wireframe's item view shows an "Ingredients" section. The brief for this part only asks for name, description, course and price, so ingredients are not captured.

# mast5112-gr1-mast5112-poe-gr01-amasuamahle
3ef7fb20aef3d2c0bc154aed77322ff6db01c159

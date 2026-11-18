HEAD
# Chef's Menu Manager (Part 3 – final version)

A React Native + TypeScript (Expo) app that lets the chef add and view menu items.
Built from the Part 1 wireframes: Home, Starters / Main Course / Dessert lists, Add New Item and Item view.

In part 3 we added new colors to the app. We also made finding a specific menu item as easy as possible by adding a search bar at the top of the Home Screen. The search bar was created in a way that does not require the user to enter the entire name of the menu item but requires a minimum of three letters to search for matches and the filters can allow the user to refine their search further in the case that there are items that share the same name.

Users can now edit an existing menu item and delete items. This makes it easy for the chef to fix errors easily without having to re-add the item and the delete item button makes removal of menu items quite easy.

## What's in the app

Clear titles, readable layout, consistent spacing `src/theme.ts` (shared colours, spacing, font sizes), `HomeScreen.tsx` 
| Capture Dish Name, Description, Course, Price | `AddItemScreen.tsx` (two `TextInput`s, course selector chips, decimal-pad price field, optional photo)
Add multiple items / view all / auto-updating list `MenuContext.tsx` holds the items; `CourseScreen.tsx` reads them, so the list refreshes the moment an item is saved. "View All Items" on Home shows every course together 
Validation + error messages `AddItemScreen.tsx` – every field required, name 2–60 chars, description 10–300 chars, course must be chosen, price must be a valid amount (> R 0, max 2 decimals). Errors show under each field, plus a summary banner 
Success confirmation | Alert after saving: **Add another** (clears the form) or **Done** (returns to the menu) 
Empty state  `EmptyState.tsx` – "No Starters yet / No menu items yet" with an "Add a menu item" button 

## Project structure
App.tsx                      navigation + providers
src/
  types.ts                   Course, MenuItem, route params
  theme.ts                   colours, spacing, shadows
  utils.ts                   price formatting / parsing
  context/MenuContext.tsx    in-memory menu state (useMenu hook)
  components/                AppButton, FormField, MenuItemCard, EmptyState
  screens/                   Home, Course, AddItem, ItemView


## Notes

- Items are stored in memory, so they reset when the app is closed.
- Editing, deleting, searching, filtering and statistics have been added.
- Colours changed.

 ## References

Expo (n.d.) Create a project. Available at: https://docs.expo.dev/get-started/create-a-project/ (Accessed: 17 November 2026).
Expo (n.d.) ImagePicker. Available at: https://docs.expo.dev/versions/latest/sdk/imagepicker/ (Accessed: 17 November 2026).
Expo (n.d.) SafeAreaContext. Available at: https://docs.expo.dev/versions/latest/sdk/safe-area-context/ (Accessed: 17 November 2026).
Expo (n.d.) StatusBar. Available at: https://docs.expo.dev/versions/latest/sdk/status-bar/ (Accessed: 10 November 2026).
Meta Platforms, Inc. (n.d.) Alert. Available at: https://reactnative.dev/docs/alert (Accessed: 10 November 2026).
Meta Platforms, Inc. (n.d.) Pressable. Available at: https://reactnative.dev/docs/pressable (Accessed: 17 November 2026).
Meta Platforms, Inc. (n.d.) ScrollView. Available at: https://reactnative.dev/docs/scrollview (Accessed: 10 November 2026).
Meta Platforms, Inc. (n.d.) StyleSheet. Available at: https://reactnative.dev/docs/stylesheet (Accessed: 10 November 2026).
Meta Platforms, Inc. (n.d.) TextInput. Available at: https://reactnative.dev/docs/textinput (Accessed: 17 November 2026).
Meta Platforms, Inc. (n.d.) createContext. Available at: https://react.dev/reference/react/createContext (Accessed: 17 November 2026).
Meta Platforms, Inc. (n.d.) useMemo. Available at: https://react.dev/reference/react/useMemo (Accessed: 13 November 2026).
Meta Platforms, Inc. (n.d.) useState. Available at: https://react.dev/reference/react/useState (Accessed: 17 November 2026).
Microsoft (n.d.) TypeScript: Documentation – Everyday Types. Available at: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html (Accessed: 17 November 2026).
React Navigation (n.d.) Configuring TypeScript. Available at: https://reactnavigation.org/docs/typescript (Accessed: 17 November 2026).
React Navigation (n.d.) Hello React Navigation. Available at: https://reactnavigation.org/docs/hello-react-navigation (Accessed: 17 November 2026).
React Navigation (n.d.) Native Stack Navigator. Available at: https://reactnavigation.org/docs/native-stack-navigator (Accessed: 17 November 2026).



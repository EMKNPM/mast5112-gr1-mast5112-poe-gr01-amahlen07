# mast5112-gr1-mast5112-poe-gr01-amahlen07
Name and surname: Amahle Ngubane
Student number: ST10524180
Module name: Mobile App Scripting
Lecture name: Fakazi Ngema
Due date: 18 November 2026
Assessment type: Portfolio of Evidence 

##ChandeLog 
1. Item Management (Edit & Delete) 
- Modal Editing Interface: Added a pre-filled React Native
- Delectation with Confirmation: Implanted native 'Alert.alert' confirmation popups before removing a dish from the array.
- Real-Time Synchronization: Updated state logic so editing or deleting an item immediately refreshes all screens views, search results, and statistics.

2. Search & Filtering System
- Live Name Search: Built real-time text filtering that updates the dish list as the user types.
- Course Category Filter Pills: Added interactive filter pills (All, Starter, Main, Dessert) to isolate dishes by course.
-  Reset Functionality: Added a one-tap Reset Search & Filters button to quickly clear query parameters and restore the full menu list.

3. Menu Statistics Dashboard
- Live Metrics Card: Built a top summary card displaying Total Dishes and calculated Average Price (R) across all active menu items.
-  Category Breakdown Badges: Added live pill badges calculating the total number of Starters, Mains, and Desserts on the menu.

4. Code Refactoring & Usability Enhancements
- Enhanced Validation: Implemented strict regex and numeric parsing (\`replace(/,/g, '.')\`) to prevent negative prices, zero values, or invalid strings.
- Reusable Styling & Helper Functions: Extracted helper functions (such as \`GetCourseBadgeStyle\`) to assign dynamic course badge colors and reduce code duplication.
- TypeScript Integration: Added strict interface definitions (\`type Dish\`) for improved type safety and state predictability.
- Improved Empty States: Added custom dash-bordered cards to inform staff when no items match their search query or when the menu is empty.

References
Microsoft, 2024. TypeScript: Documentation - JSX. [online] Available at: https://www.typescriptlang.org/docs/handbook/jsx.html [Accessed 18 November 2026].

React, 2024. Reusing logic with custom hooks. [online] Available at: https://react.dev/learn/reusing-logic-with-custom-hooks [Accessed 18 November 2026].

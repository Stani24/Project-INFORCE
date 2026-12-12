Project documentation

Setup
1. Download or copy the project to your computer.
2.Open the project folder and run `index.html` with a double-click (it opens in any modern browser – Chrome, Safari, Firefox, Edge).

Structure
- `index.html` – The base structure of the website, including a header, information cards, a text box, filters, a progress bar and a dynamic list of all the goals.
- `index.css` – Interface styling with CSS, used for theme switching, and mobile-friendly.
- `index.js` – The entire dynamic logic: Initializing 3 goals when `localStorage` is empty, filtering, real-time progress calculating and theme management.

Main Functions:
- Goal management -adds or deletes  goals, with filtering posibilities.
- Data saving - Saving goals in `localStorage` for persistence across sessions.
- Filtering - Switching between "All", "Active", and "Completed" tasks.
- Interactive statistics: Automatic calculation of total goals, completed goals, and percentage progress.
- Dark and light theme: Toggling with a button and saving the choice in the browser.

Test Cases:
1. Empty input: Clicking the "Add" button with an empty field or only spaces ("   "). Displays a warning.
2. Duplicate goal: Entering an existing goal (e.g., "Да науча SQL"), regardless of uppercase/lowercase letters. Shows a message that the goal already exists in the list.
3. Reload / Refresh: Checking off a goal and refreshing the page. Data is restored properly after reload.
4. Filter by "Active": Clicking the "Active" button. Active tasks are shown.
5. Filter by "Completed": Clicking the "Completed" button. Completed tasks are shown.
6. Delete goal: Deleting a goal with the "Delete" button. The goal is removed.
7. Theme toggle: Pressing the theme-switch button. The theme changes immediately and is remembered across refreshes.
8. Progress bar: Marking a goal as completed. The progress bar updates.

Report:
Challenges - 
1. Handling an empty array in localStorage: When all goals were deleted, localStorage saved an empty array [], causing the logic to mistakenly treat it as valid existing data on the next load.
2. Element overlap on mobile screens: When opened on mobile devices (iPhone), the cards and statistics panel overlapped each other due to missing responsive positioning.
3. The three default goals not showing when opened from the folder: The three initial goals did not appear when launching directly from the folder, though they showed when opened via VS Code.
Fixes/Solutions - 
1. Fixes in the `index.js` file.
2. Fixes in the `index.css` file related to element overlaping/positioning.

Sources and Tools:
1. Tools
- Visual Studio Code - IDE.
- Youtube - used as a video source for reference guidance.
2. AI usage
-  AI was used to help optimize the mobile design (preventing overlaps), clear up bugs in localStorage initialization, and validate goal values and the three default goals.
3. The results were tested in the browser.

Project documentation

Setup
Open the project using this URL: "https://stani24.github.io/Project-INFORCE/"
OR
1. Download or copy the project to your computer.
2. Open the project folder in Visual Studio Code.
3. Install the backend dependencies by opening a terminal in the backend folder and running npm install.
4. Create a .env file inside the backend folder and add your Gemini API key:
5. GEMINI_API_KEY=api_key_here
6. Start the backend by running npm start inside the backend folder.
7. Run `index.html` using VS Code Live Server (the AI and Wise Quotes features require the backend to be running).

Structure
- `index.html` – The base structure of the website, including a header, information cards, a text box, filters, a progress bar and a dynamic list of all the goals.
- `weather.html` - This page shows the weather in Smolyan using an API. The page contains a button and a result label.
- `WiseQuotes.html` - This pages generates a quote when the button is clicked. The page contains a button and a result label.
- `ai.html` - This page contains a textbox, an options box and a button that generates the AI's output.
- `css/` – Contains the CSS files used for the website's styling, themes and responsive design.
- `javascript/goals.js` – The entire dynamic logic in `index.html`: Initializing 3 goals when `localStorage` is empty, handles adding, deleting, filtering and completing goals, as well as calculating progress.
- `javascript/api.js` – Handles requests to the weather API and displays the retrieved information.
- `javascript/quotes.js` – Handles retrieving and displaying random quotes.
- `javascript/ai.js` – Handles the AI form and displays the generated learning recommendations.
- `backend/server.js` – Runs the Node.js server and handles requests to the external APIs and Gemini AI.
- `backend/.env` – Stores the Gemini API key locally. It should not be uploaded to GitHub.
This website uses Note.js for the backend

Main Functions:
- Goal management - Adds or deletes goals, with filtering posibilities.
- Data saving - Saving goals in `localStorage` for persistence across sessions.
- Filtering - Switching between "All", "Active", and "Completed" tasks.
- Interactive statistics: Automatic calculation of total goals, completed goals, and percentage progress.
- Weather information - Retrieves the weather conditions in Smolyan using an API.
- Wise quotes – Generates a random quote and displays its author.
- AI helper/learning assistant - Generates an AI response (learning recommendations) based on the input.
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
9. Weather: Opening the weather page. The weather information is displayed, or an error message appears if the request fails
10. Quote: Clicking the button. A random quote and its author are displayed, or an error message appears if the request fails
11. AI helper/learning assistant: Entering a topic and selecting a difficulty level. A personalized learning recommendation is generated.

Report:
Challenges - 
1. Handling an empty array in localStorage: When all goals were deleted, localStorage saved an empty array [], causing the logic to mistakenly treat it as valid existing data on the next load.
2. Element overlap on mobile screens: When opened on mobile devices (iPhone), the cards and statistics panel overlapped each other due to missing responsive positioning.
3. The three default goals not showing when opened from the folder: The three initial goals did not appear when launching directly from the folder, though they showed when opened via VS Code.
4. External API integration: Some API requests could not be made directly from the browser because of CORS restrictions.
5. Protecting the AI API key: The Gemini API requires an API key, which should not be exposed in frontend JavaScript or a public GitHub repository.
Fixes/Solutions - 
1. Fixes in the `goals.js` file.
2. Fixes in the `/css` folder related to element overlaping/positioning.
3. Using a Node.js backend to handle external API requests and communicate with the frontend.
4. Storing the Gemini API key in a .env file and accessing it through the backend.

Sources and Tools:
1. Tools
- Visual Studio Code - IDE.
- Youtube - used as a video source for reference guidance.
- Google AI Studio - used to access Gemini AI.
- Render - backend hosting.
2. APIs
- Open-Meteo API - used to retrieve weather information.
- ZenQuotes API - used to retrieve inspirational quotes.
- Google Gemini API - used to generate personalized learning recommendations.
3. AI usage
-  AI was used to help optimize the mobile design (preventing overlaps), clear up bugs in localStorage initialization, validate goal values and the three default goals, createing the `backend/server.js` file, giving ideas how to implement the AI helper/learning assistant.
4. The results were tested in the browser.


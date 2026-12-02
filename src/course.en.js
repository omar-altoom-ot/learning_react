import {modules} from './course'
const lessons = [
  [
    "What is React?",
    "Describe what the appointments board should look like for the current data. When that data changes, React calls your component again and updates the relevant parts of the page.",
    "Build a Welcome component with a greeting and a clinic heading. Render it inside App."
  ],
  [
    "Set up a project",
    "Older Create React App projects typically use src/index.js and npm start. For these exercises, create a Vite project with the React template. Install its packages, then launch the development server.",
    "Change the heading in App.jsx and verify that the browser updates when you save."
  ],
  [
    "Single-page applications",
    "The browser loads an HTML document, then JavaScript changes its contents. A router can update the URL and browser history while keeping the application shell mounted.",
    "Switch between two views using a page variable. Watch the Document requests in the Network panel."
  ],
  [
    "Component architecture",
    "Give each component a clear responsibility. A doctor card displays one name and specialty, while the list decides which doctors to show. Editing the card then updates every instance.",
    "Sketch a clinic component tree. Create Header, DoctorList and DoctorCard in separate files."
  ],
  [
    "Development tools",
    "Edit files in VS Code, read errors in the console and inspect component props with React DevTools. Webpack bundles modules; npm manages packages and runs project scripts.",
    "Inspect Welcome in the Components tab. Build the project and find its production output."
  ],
  [
    "Writing JSX",
    "JSX combines interface markup with JavaScript expressions inside braces. Close each tag, wrap adjacent elements in a fragment and use className for CSS classes.",
    "Display a clinic name and city from one object. Change the city in the object."
  ],
  [
    "Translating JSX with Babel",
    "Browsers execute JavaScript. A compiler such as Babel converts JSX into calls that describe React elements. Modern JSX transforms can import the required helper functions automatically.",
    "Import React, render a and b side by side and compare the results in the Elements panel."
  ],
  [
    "Virtual DOM and real DOM",
    "Rendering produces a description of the desired screen. React compares it with the previous description and commits the necessary changes to the DOM. Stable keys identify list items when their order changes.",
    "Render three patients and remove the middle one. Use each patient’s ID as the row key."
  ],
  [
    "Rendering elements",
    "Use conditions to choose a view, filter to select records, map to render rows and reduce to calculate totals. Calculate the total from the same collection that the screen displays.",
    "Show active visits and their total fees. Display a helpful message when none are active."
  ],
  [
    "The ReactDOM entry point",
    "createRoot connects a React tree to an existing HTML element. Calling render supplies the root component. Create the root once when the application starts.",
    "Match the HTML element ID to the entry point. Try a different ID, read the error and fix it."
  ],
  [
    "Function and class components",
    "A function component starts with a capital letter and returns JSX. A class component extends Component and returns its interface from render. Start subscriptions in componentDidMount and clean them up in componentWillUnmount.",
    "Import Component and render both versions. Log when the class mounts and unmounts."
  ],
  [
    "Passing props",
    "A parent passes values as element properties. The child receives an object and can destructure the fields it needs. To request a change, the child calls a callback passed by its parent.",
    "Render two doctors with one component. Pass onSelect and display the selected name in the parent."
  ],
  [
    "The children prop",
    "Content nested between a component’s opening and closing tags becomes its children prop. A reusable panel can provide the frame while its caller supplies the content.",
    "Use the same Panel twice. Put a table in one instance and a form in the other."
  ],
  [
    "Reusable components",
    "Separate the common structure from the changing details. A reusable button can accept its label as children and its behavior as onClick. An explicit button type prevents accidental form submission.",
    "Use Button for booking and cancellation. Give each instance its own behavior."
  ],
  [
    "Understanding state",
    "State is memory that React preserves between renders. A local variable is recreated each time the function runs. useState returns the current value and a setter that requests an update.",
    "Toggle visit details with a button. Verify that two clicks restore the original state."
  ],
  [
    "Updating component state",
    "Create a new array when changing a collection in state. When the result depends on the latest value, use a functional update so that consecutive changes build on one another.",
    "Add two visits, then remove one with filter. Verify that the other visit remains."
  ],
  [
    "Lifting state up",
    "When siblings need the same selection, keep it in their closest common parent. Pass the value to the display and the setter to the picker so both use a single source.",
    "Connect a day picker to the schedule heading. Changing the day should update both."
  ],
  [
    "State and props",
    "A component owns its state and receives props from its parent. Calculate derived values during rendering to keep them consistent with the underlying data.",
    "Pass slots to a summary. Book one slot in the parent and verify that the available count decreases."
  ],
  [
    "Introduction to Hooks",
    "Hooks give function components access to state, refs and context. useRef keeps a stable object across renders. Attach it to an input to focus that field from a button.",
    "Add a button that focuses the search field. Check that you can type immediately after clicking."
  ],
  [
    "Using useState",
    "Each render sees a snapshot of state. To increment twice, pass two updater functions. React gives the second function the result of the first.",
    "Start at zero. Click the double-increment button three times and verify that it displays six."
  ],
  [
    "Using useEffect",
    "Use an effect to synchronize with an external system such as a timer. React runs cleanup before restarting an effect with changed dependencies and when the component unmounts.",
    "Build a waiting timer. Hide and show the component and verify that it advances once per second."
  ],
  [
    "Rules of Hooks",
    "React relies on a consistent Hook order. Call Hooks at the top level of components or custom Hooks, before conditional returns. Put a condition inside the effect and list the reactive values it reads.",
    "Update the tab title only when the clinic is active. Test switching the active flag."
  ],
  [
    "Building a custom Hook",
    "A custom Hook shares reusable logic and has a name beginning with use. Each call has independent state. Lift state to a common parent when several components need the same value.",
    "Use useToggle in two cards. Opening one card should leave the other closed."
  ],
  [
    "Handling events",
    "Pass a handler function so it runs when the event happens. When the handler needs a record ID, an arrow function postpones the call and captures the ID for that row.",
    "Add a cancellation button to each appointment. Verify that clicking removes only its row."
  ],
  [
    "Controlled and uncontrolled inputs",
    "A controlled input gets its value from React state and updates it on change. An uncontrolled input keeps its value in the DOM. Read it on submit using FormData and the field name.",
    "Show a live preview of the name and read the phone number when the form is submitted."
  ],
  [
    "Submission and validation",
    "preventDefault stops the default navigation. Trim the input, validate it and show an error beside the invalid field. Save only after validation succeeds.",
    "Test an empty name, spaces and a valid name. Verify that only the valid name is saved."
  ],
  [
    "Managing multiple fields",
    "Keep related fields in an object. The input name selects the property to update. Spread the previous object to retain the other values and clear the form after a successful save.",
    "Connect name, specialty and date to one handler. Changing the date should preserve the name."
  ],
  [
    "Introduction to routing",
    "BrowserRouter connects the browser URL to the component tree. Link navigates within the app and supports browser history. Install react-router-dom and import the routing components used here.",
    "Add links to the doctors page and the home page. Test the browser Back button."
  ],
  [
    "Defining routes",
    "Routes chooses a branch matching the URL. A Route pairs a path pattern with an element. Use a wildcard route to show a helpful page for unknown addresses.",
    "Add a doctors route. Test the home page, the doctors page and an unknown URL."
  ],
  [
    "Dynamic routes",
    "One route pattern can serve many records. A segment beginning with a colon represents a variable, while each link uses an actual doctor ID.",
    "Create links for two different doctors using the same route pattern."
  ],
  [
    "Nested routes",
    "A parent layout stays visible while its Outlet displays the matching child. Child paths inherit the parent prefix. An index child appears at the parent URL itself.",
    "Place Outlet in Layout. Check that the clinic menu stays visible at /clinic/visits."
  ],
  [
    "Reading route parameters",
    "useParams returns strings. Convert IDs to compatible types before comparing them. A URL can match the pattern even when its ID has no corresponding record.",
    "Display the doctor’s name for a known ID and a helpful message for an unknown one."
  ],
  [
    "Requests with Fetch and Axios",
    "With fetch, check response.ok and parse the JSON body. Axios places the response body in data and rejects unsuccessful HTTP statuses by default. Point both examples at your JSON endpoint.",
    "Request the same doctors list with both tools. Compare the responses before extracting the data."
  ],
  [
    "Fetching in an effect",
    "Start the request in an effect that depends on the selected ID. An earlier request may finish after a later one. A cleanup flag prevents the old result from overwriting the current selection.",
    "Throttle the network and switch between two doctors. Verify that the last selection stays visible."
  ],
  [
    "Loading and error states",
    "Distinguish a pending request from an empty response or a connection failure. Set loading before the request, clear it in finally and reset any previous error when retrying.",
    "Add a Retry button. Simulate offline mode, restore the connection and retry."
  ],
  [
    "Rendering data and CRUD",
    "Map JSON records to rows with stable keys. Use POST to create, PATCH to modify fields and DELETE to remove a record. Update the list after success using the ID returned by the server.",
    "Implement all four CRUD operations on test appointments in Laravel. Reload to verify persistence."
  ],
  [
    "When to use Redux",
    "A shared store helps when several screens read and update the same data in different ways. A draft field can stay local while confirmed visits are shared by booking and reporting screens.",
    "Decide where to store a draft name, confirmed appointments and a filter used by one screen. Explain each choice."
  ],
  [
    "Store, reducers and actions",
    "The store holds state. An action describes an event using a type and optional payload. A reducer calculates the next state from the previous state and action without network calls or other side effects.",
    "Run the reducer with state 2 and an increment of 3. Then try an unknown action with state 2."
  ],
  [
    "Redux data flow",
    "The interface dispatches an action. The store runs the reducer and notifies subscribers. The interface reads the updated value and renders the affected view.",
    "Trace a booking from the click to the new appointment count. Record the value before and after each event."
  ],
  [
    "Redux and Context",
    "Context passes a value down a tree. useContext reads the nearest matching provider. A component can consume separate contexts for language and user. Redux adds reducers, selectors, subscriptions and an action history.",
    "Create contexts for language and clinic. Pass a language setter with its value and verify that consumers update."
  ],
  [
    "Setting up Redux Toolkit",
    "createSlice groups a slice name, initial state and reducers and generates corresponding actions. Immer supports mutation-style updates inside slice reducers. Register each reducer under a key in configureStore.",
    "Install @reduxjs/toolkit and react-redux. Import createSlice and configureStore, then initialize the counter slice."
  ],
  [
    "Connecting the store",
    "Provider from react-redux makes a store available to descendant components. Create the store outside App so that a re-render keeps the same store instance.",
    "Read state from a nested component and verify that it reaches the store through Provider."
  ],
  [
    "Selecting and dispatching",
    "useSelector subscribes to the value returned by a selector. useDispatch provides the dispatch function. Select just the data a component uses to avoid updates caused by unrelated fields.",
    "Put the increment button and count in different components. Verify that both use the same store."
  ],
  [
    "Counter mini-project",
    "Split the app into a slice, controls and a display. Use an action payload for a variable increment. Convert text input to a number before dispatching.",
    "Build a visit counter with increment, decrement and reset controls. Test an increment of five."
  ],
  [
    "DevTools and thunks",
    "Redux DevTools shows the action sequence and state changes. configureStore includes thunk support. createAsyncThunk generates pending, fulfilled and rejected actions; handle them in extraReducers to display request progress.",
    "Handle all three request states. Inspect the actions after a successful request and again with the server offline."
  ],
  [
    "Preparing a production build",
    "Vite outputs optimized static files in dist. VITE_ variables are embedded at build time and are visible in the browser. Keep server secrets in Laravel.",
    "Preview the production build locally. Open the details page directly and verify the API address."
  ],
  [
    "Deploying to Netlify",
    "Connect the repository and choose the project root, build command and dist publish directory. For BrowserRouter, add public/_redirects so interface routes resolve to index.html.",
    "Deploy, open an internal URL in a new tab and refresh it."
  ],
  [
    "Deploying to Vercel",
    "Import the repository, select Vite and the correct project root, and set the API address before building. With a separate API server, vercel.json can rewrite interface routes to the entry document.",
    "Push a small change. Test the preview URL and a details route before releasing it."
  ],
  [
    "Checking production performance",
    "Measure renders with the Profiler. memo can skip rendering a child with unchanged props. useCallback preserves function identity while dependencies remain stable. Compare measurements before and after each change.",
    "Profile a large list while editing an unrelated field. Check console errors, asset sizes and the mobile experience."
  ]
]
const codeText = {
  "أهلًا بالطبيب": "Welcome, doctor",
  "د. صبحي": "Dr. Sobhi",
  "صبحي": "Sobhi",
  "بحث": "Search",
  "إلغاء الموعد": "Cancel appointment",
  "أدخل الاسم": "Enter a name",
  "الأطباء": "Doctors",
  "التفاصيل": "Details",
  "تعذر التحميل": "Loading failed",
  "تعذّر الاتصال": "Connection failed",
  "داخل الابن": "Inside the child",
  "عند الضغط": "On click"
}
let index = 0
export const englishModules = modules.map(module => ({ ...module, title: module.english, lessons: module.lessons.map(({code}) => {
  const [title, explanation, task] = lessons[index++]
  for (const [arabic, english] of Object.entries(codeText)) code = code.replaceAll(arabic, english)
  return {title, explanation, task, code}
}) }))

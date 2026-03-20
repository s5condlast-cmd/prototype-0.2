**Android Activities, Intents & UI Quiz**

---

**1. A ___ represents a single screen in the app where the user can perform a single focused task.**
- A. Service
- B. Fragment
- C. Activity
- D. Intent

---

**2. `onCreate()` happens how many times during an activity's lifetime?**
- A. Every time it becomes visible
- B. Only once
- C. Twice
- D. Every time the user interacts with it

---

**3. `onStart()` is followed by which two possible callbacks?**
- A. onCreate() or onDestroy()
- B. onResume() or onStop()
- C. onPause() or onDestroy()
- D. onRestart() or onPause()

---

**4. When is `onResume()` invoked?**
- A. When the activity is no longer visible
- B. When the app is launched for the first time
- C. Before the activity starts interacting with the user
- D. When another activity is resuming

---

**5. `onPause()` is followed by which two possible callbacks?**
- A. onCreate() or onStop()
- B. onResume() or onStop()
- C. onStart() or onDestroy()
- D. onRestart() or onDestroy()

---

**6. When is `onStop()` invoked?**
- A. When the app is first launched
- B. When the activity starts interacting with the user
- C. When a configuration change occurs
- D. When the activity is no longer visible to the user

---

**7. Which of the following can trigger `onDestroy()`?**
- A. The user scrolls the screen
- B. The activity becomes visible
- C. Device rotation or multi-window mode
- D. The activity starts interacting with the user

---

**8. When is `onRestart()` invoked and what does it always follow with?**
- A. When the app launches; always followed by onCreate()
- B. When the activity comes back after being stopped; always followed by onStart()
- C. When the activity is destroyed; always followed by onStop()
- D. When the system resumes another activity; always followed by onPause()

---

**9. An ___ is an asynchronous message that is used in an activity to request an action from another activity, or from some other app component.**
- A. Activity
- B. Fragment
- C. Intent
- D. Service

---

**10. The ___ is the activity that will receive the intent.**
- A. Main Activity
- B. Source Activity
- C. Target Activity
- D. Host Activity

---

**11. ___ contains a reference to the data you want the receiving activity to operate on.**
- A. Intent flags
- B. Intent extras
- C. Intent category
- D. Intent data/object

---

**12. ___ carry information the receiving activity requires to accomplish the requested action (optional).**
- A. Intent flags
- B. Intent extras
- C. Intent data/object
- D. Target activity

---

**13. ___ may instruct the Android system how to launch an Activity or how to treat it after it's launched (optional).**
- A. Intent extras
- B. Intent data/object
- C. Intent flags
- D. Explicit intent

---

**14. ___ : The target of the intent (the class name of the activity) is already identified.**
- A. Implicit intent
- B. Intent flag
- C. Explicit intent
- D. Intent extra

---

**15. ___ : The target of the intent is not yet identified but there is a general action to perform. It also includes an action, category, and data type.**
- A. Explicit intent
- B. Intent flag
- C. Intent extra
- D. Implicit intent

---

**16. The ___ attribute indicates that the main activity is the parent of the second activity. This enables a left-facing arrow that allows the user to navigate from the current activity to its parent activity.**
- A. intentFlags
- B. parentActivityName
- C. mainActivity
- D. targetActivity

---

**17. The ___ defines the structure for an app's user interface.**
- A. Activity
- B. Intent
- C. Layout
- D. Fragment

---

**18. ___ (widget) draws something the user can see and interact with.**
- A. ViewGroup
- B. Layout
- C. Fragment
- D. View

---

**19. ___ (layout) is an invisible container that defines the layout structure for View and other ViewGroup objects.**
- A. View
- B. Fragment
- C. ViewGroup
- D. Activity

---

**20. ___ : The presentation of the app can be separated from the code that controls its behavior.**
- A. Instantiate layout elements at runtime
- B. Declare UI elements in XML
- C. Declare UI elements at runtime
- D. Instantiate layout elements in XML

---

**21. ___ : The View and ViewGroup objects can be created and their properties can be manipulated programmatically.**
- A. Declare UI elements in XML
- B. Declare UI elements at runtime
- C. Instantiate layout elements at runtime
- D. Instantiate layout elements in XML

---

**22. ___ is an interface to global information about an application environment.**
- A. Activity
- B. Intent
- C. Layout
- D. Context

---

**23. ___ sets the size of the view to the dimensions required by its content.**
- A. match_parent
- B. fill_parent
- C. wrap_content
- D. set_content

---

**24. ___ sets the view to be as big as its parent view group will allow.**
- A. wrap_content
- B. fill_parent
- C. match_parent
- D. set_parent

---

**25. ___ creates large and complex layouts with a flat view hierarchy (no nested view groups).**
- A. Linear Layout
- B. Relative Layout
- C. Frame Layout
- D. Constraint Layout

---

**26. ___ organizes its child view elements into a single horizontal or vertical row.**
- A. Constraint Layout
- B. Linear Layout
- C. Grid Layout
- D. Table Layout

---

**27. ___ is used to specify the location of child objects relative to each other or to the parent.**
- A. Linear Layout
- B. Frame Layout
- C. Relative Layout
- D. Grid Layout

---

**28. ___ is used for displaying web pages.**
- A. Frame Layout
- B. Table Layout
- C. Grid Layout
- D. Web View

---

**29. ___ is designed to block out an area on the screen to display a single item.**
- A. Frame Layout
- B. Table Layout
- C. Linear Layout
- D. Web View

---

**30. ___ arranges its child objects into rows and columns.**
- A. Grid Layout
- B. Frame Layout
- C. Table Layout
- D. Relative Layout

---

**31. ___ arranges its child objects in a rectangular grid that can be scrolled.**
- A. Table Layout
- B. Grid Layout
- C. Frame Layout
- D. Linear Layout

---

**32. A ___ is a message that Android displays outside the app's UI to provide the user with reminders, communication from other people, or other timely information from the app.**
- A. Toast
- B. Dialog
- C. Notification
- D. Snackbar

---

**33. The ___ allows to view more details and take actions with the notification.**
- A. App bar
- B. Notification drawer
- C. Menu
- D. Dialog

---

**34. The ___ provides a visual structure and interactive elements that are familiar to users.**
- A. Notification drawer
- B. Toast
- C. App bar/action bar
- D. Snackbar

---

**35. A ___ provides simple feedback about an operation in a small popup.**
- A. Dialog
- B. Snackbar
- C. Notification
- D. Toast

---

**36. A ___ provides a quick pop-up message to the user.**
- A. Toast
- B. Menu
- C. Snackbar
- D. Dialog

---

**37. A ___ is a small window that prompts the user to make a decision or enter additional information. It is not designed to fill the screen.**
- A. Snackbar
- B. Toast
- C. Dialog
- D. Notification

---

**38. A ___ is used to present user actions and other options in the app's activities.**
- A. Dialog
- B. Menu
- C. Toast
- D. Snackbar

---

**Answers:** 1-C, 2-B, 3-B, 4-C, 5-B, 6-D, 7-C, 8-B, 9-C, 10-C, 11-D, 12-B, 13-C, 14-C, 15-D, 16-B, 17-C, 18-D, 19-C, 20-B, 21-C, 22-D, 23-C, 24-C, 25-D, 26-B, 27-C, 28-D, 29-A, 30-C, 31-B, 32-C, 33-B, 34-C, 35-D, 36-C, 37-C, 38-B
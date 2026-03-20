/* ══════════════════════════════════════
   Shared Data — data.js
══════════════════════════════════════ */
const subjects = [
  {
    id:   'web',
    cls:  'black',
    tag:  'IT601M · WS',
    name: 'Web Systems\nand Technologies',
    desc: 'Focuses on the development, design, and maintenance of websites and web applications using tools, frameworks, and programming languages to create functional and user-friendly online systems.',
    questions: [
      {
        q: "What does HTML stand for?",
        options: ["HyperText Markup Language", "HighText Machine Language", "HyperTabular Markup Language", "None of the above"],
        correct: 0,
        desc: "HTML uses tags to structure web content like headings, paragraphs, and links."
      },
      {
        q: "Which CSS property is used to change the background color?",
        options: ["color", "bg-color", "background-color", "bgcolor"],
        correct: 2,
        desc: "The background-color property sets the background color of an element."
      },
      {
        q: "What is the default port for HTTP?",
        options: ["443", "80", "21", "22"],
        correct: 1,
        desc: "Port 80 is the standard port for unencrypted HTTP traffic."
      },
      {
        q: "Which JavaScript method is used to select an element by ID?",
        options: ["querySelector", "getElementByClass", "getElementById", "selectById"],
        correct: 2,
        desc: "getElementById() returns the element with the specified ID."
      },
      {
        q: "What does DNS stand for?",
        options: ["Data Network Service", "Digital Name System", "Domain Name System", "Distributed Node System"],
        correct: 2,
        desc: "DNS translates domain names into IP addresses for browsers."
      }
    ]
  },
  {
    id:   'ia',
    cls:  'gray',
    tag:  'IT601M · IA',
    name: 'Information\nAssurance & Security',
    desc: 'Deals with protecting information and systems from threats by ensuring data confidentiality, integrity, and availability through security practices, policies, and technologies.',
    questions: [
      {
        q: "What does the 'C' in CIA triad stand for?",
        options: ["Control", "Confidentiality", "Consistency", "Cloud"],
        correct: 1,
        desc: "Confidentiality ensures only authorized users can access sensitive data."
      },
      {
        q: "What is a common method for multi-factor authentication?",
        options: ["Using only a password", "Using a password and a physical token", "Using a username only", "Sharing your password"],
        correct: 1,
        desc: "MFA combines something you know (password) with something you have (token)."
      },
      {
        q: "What type of malware encrypts files and demands payment?",
        options: ["Spyware", "Adware", "Ransomware", "Trojan"],
        correct: 2,
        desc: "Ransomware holds files hostage until the victim pays a ransom."
      },
      {
        q: "What does VPN stand for?",
        options: ["Virtual Private Network", "Variable Public Node", "Visual Protocol Network", "Verified Password Node"],
        correct: 0,
        desc: "VPNs create secure encrypted connections over the internet."
      },
      {
        q: "Which protocol is used for secure web browsing?",
        options: ["HTTP", "FTP", "HTTPS", "SSH"],
        correct: 2,
        desc: "HTTPS uses TLS/SSL to encrypt data between browser and server."
      }
    ]
  },
  {
    id:   'mobile',
    cls:  'white',
    tag:  'IT601M · MS',
    name: 'Mobile Systems\nand Technologies',
    desc: 'Covers the design and development of applications for mobile devices, including smartphones and tablets, using mobile platforms, tools, and technologies to deliver efficient and accessible solutions.',
    questions: [
      {
        q: "A ___ represents a single screen in the app where the user can perform a single focused task.",
        options: ["Service", "Fragment", "Activity", "Intent"],
        correct: 2
      },
      {
        q: "`onCreate()` happens how many times during an activity's lifetime?",
        options: ["Every time it becomes visible", "Only once", "Twice", "Every time the user interacts with it"],
        correct: 1
      },
      {
        q: "`onStart()` is followed by which two possible callbacks?",
        options: ["onCreate() or onDestroy()", "onResume() or onStop()", "onPause() or onDestroy()", "onRestart() or onPause()"],
        correct: 1
      },
      {
        q: "When is `onResume()` invoked?",
        options: ["When the activity is no longer visible", "When the app is launched for the first time", "Before the activity starts interacting with the user", "When another activity is resuming"],
        correct: 2
      },
      {
        q: "`onPause()` is followed by which two possible callbacks?",
        options: ["onCreate() or onStop()", "onResume() or onStop()", "onStart() or onDestroy()", "onRestart() or onDestroy()"],
        correct: 1
      },
      {
        q: "When is `onStop()` invoked?",
        options: ["When the app is first launched", "When the activity starts interacting with the user", "When a configuration change occurs", "When the activity is no longer visible to the user"],
        correct: 3
      },
      {
        q: "Which of the following can trigger `onDestroy()`?",
        options: ["The user scrolls the screen", "The activity becomes visible", "Device rotation or multi-window mode", "The activity starts interacting with the user"],
        correct: 2
      },
      {
        q: "When is `onRestart()` invoked and what does it always follow with?",
        options: ["When the app launches; always followed by onCreate()", "When the activity comes back after being stopped; always followed by onStart()", "When the activity is destroyed; always followed by onStop()", "When the system resumes another activity; always followed by onPause()"],
        correct: 1
      },
      {
        q: "An ___ is an asynchronous message that is used in an activity to request an action from another activity, or from some other app component.",
        options: ["Activity", "Fragment", "Intent", "Service"],
        correct: 2
      },
      {
        q: "The ___ is the activity that will receive the intent.",
        options: ["Main Activity", "Source Activity", "Target Activity", "Host Activity"],
        correct: 2
      },
      {
        q: "___ contains a reference to the data you want the receiving activity to operate on.",
        options: ["Intent flags", "Intent extras", "Intent category", "Intent data/object"],
        correct: 3
      },
      {
        q: "___ carry information the receiving activity requires to accomplish the requested action (optional).",
        options: ["Intent flags", "Intent extras", "Intent data/object", "Target activity"],
        correct: 1
      },
      {
        q: "___ may instruct the Android system how to launch an Activity or how to treat it after it's launched (optional).",
        options: ["Intent extras", "Intent data/object", "Intent flags", "Explicit intent"],
        correct: 2
      },
      {
        q: "___ : The target of the intent (the class name of the activity) is already identified.",
        options: ["Implicit intent", "Intent flag", "Explicit intent", "Intent extra"],
        correct: 2
      },
      {
        q: "___ : The target of the intent is not yet identified but there is a general action to perform. It also includes an action, category, and data type.",
        options: ["Explicit intent", "Intent flag", "Intent extra", "Implicit intent"],
        correct: 3
      },
      {
        q: "The ___ attribute indicates that the main activity is the parent of the second activity. This enables a left-facing arrow that allows the user to navigate from the current activity to its parent activity.",
        options: ["intentFlags", "parentActivityName", "mainActivity", "targetActivity"],
        correct: 1
      },
      {
        q: "The ___ defines the structure for an app's user interface.",
        options: ["Activity", "Intent", "Layout", "Fragment"],
        correct: 2
      },
      {
        q: "___ (widget) draws something the user can see and interact with.",
        options: ["ViewGroup", "Layout", "Fragment", "View"],
        correct: 3
      },
      {
        q: "___ (layout) is an invisible container that defines the layout structure for View and other ViewGroup objects.",
        options: ["View", "Fragment", "ViewGroup", "Activity"],
        correct: 2
      },
      {
        q: "___ : The presentation of the app can be separated from the code that controls its behavior.",
        options: ["Instantiate layout elements at runtime", "Declare UI elements in XML", "Declare UI elements at runtime", "Instantiate layout elements in XML"],
        correct: 1
      },
      {
        q: "___ : The View and ViewGroup objects can be created and their properties can be manipulated programmatically.",
        options: ["Declare UI elements in XML", "Declare UI elements at runtime", "Instantiate layout elements at runtime", "Instantiate layout elements in XML"],
        correct: 2
      },
      {
        q: "___ is an interface to global information about an application environment.",
        options: ["Activity", "Intent", "Layout", "Context"],
        correct: 3
      },
      {
        q: "___ sets the size of the view to the dimensions required by its content.",
        options: ["match_parent", "fill_parent", "wrap_content", "set_content"],
        correct: 2
      },
      {
        q: "___ sets the view to be as big as its parent view group will allow.",
        options: ["wrap_content", "fill_parent", "match_parent", "set_parent"],
        correct: 2
      },
      {
        q: "___ creates large and complex layouts with a flat view hierarchy (no nested view groups).",
        options: ["Linear Layout", "Relative Layout", "Frame Layout", "Constraint Layout"],
        correct: 3
      },
      {
        q: "___ organizes its child view elements into a single horizontal or vertical row.",
        options: ["Constraint Layout", "Linear Layout", "Grid Layout", "Table Layout"],
        correct: 1
      },
      {
        q: "___ is used to specify the location of child objects relative to each other or to the parent.",
        options: ["Linear Layout", "Frame Layout", "Relative Layout", "Grid Layout"],
        correct: 2
      },
      {
        q: "___ is used for displaying web pages.",
        options: ["Frame Layout", "Table Layout", "Grid Layout", "WebView"],
        correct: 3
      },
      {
        q: "___ is designed to block out an area on the screen to display a single item.",
        options: ["Frame Layout", "Table Layout", "Linear Layout", "WebView"],
        correct: 0
      },
      {
        q: "___ arranges its child objects into rows and columns.",
        options: ["Grid Layout", "Frame Layout", "Table Layout", "Relative Layout"],
        correct: 2
      },
      {
        q: "___ arranges its child objects in a rectangular grid that can be scrolled.",
        options: ["Table Layout", "Grid Layout", "Frame Layout", "Linear Layout"],
        correct: 1
      },
      {
        q: "A ___ is a message that Android displays outside the app's UI to provide the user with reminders, communication from other people, or other timely information from the app.",
        options: ["Toast", "Dialog", "Notification", "Snackbar"],
        correct: 2
      },
      {
        q: "The ___ allows to view more details and take actions with the notification.",
        options: ["App bar", "Notification drawer", "Menu", "Dialog"],
        correct: 1
      },
      {
        q: "The ___ provides a visual structure and interactive elements that are familiar to users.",
        options: ["Notification drawer", "Toast", "App bar/action bar", "Snackbar"],
        correct: 2
      },
      {
        q: "A ___ provides simple feedback about an operation in a small popup.",
        options: ["Dialog", "Snackbar", "Notification", "Toast"],
        correct: 3
      },
      {
        q: "A ___ provides a quick pop-up message to the user.",
        options: ["Toast", "Menu", "Snackbar", "Dialog"],
        correct: 2
      },
      {
        q: "A ___ is a small window that prompts the user to make a decision or enter additional information. It is not designed to fill the screen.",
        options: ["Snackbar", "Toast", "Dialog", "Notification"],
        correct: 2
      },
      {
        q: "A ___ is used to present user actions and other options in the app's activities.",
        options: ["Dialog", "Menu", "Toast", "Snackbar"],
        correct: 1
      }
    ]
  }
];

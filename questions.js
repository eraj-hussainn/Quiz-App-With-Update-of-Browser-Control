// Question bank - based on "A Smarter Way to Learn JavaScript" (chapters 1-81)
// Each attempt picks QUESTIONS_PER_QUIZ random questions from this list.
var QUESTIONS_PER_QUIZ = 15;

var questionBank = [
  // Ch 1-4: alerts, variables, names
  { question: "Which function shows a pop-up message box to the user?", opt1: "alert()", opt2: "msg()", opt3: "popup()", opt4: "display()", ans: "alert()" },
  { question: "Which variable name is ILLEGAL in JavaScript?", opt1: "score1", opt2: "_score", opt3: "1score", opt4: "$score", ans: "1score" },
  { question: "Which value is stored as a string?", opt1: "25", opt2: "'25'", opt3: "true", opt4: "3.14", ans: "'25'" },

  // Ch 5-8: math and concatenation
  { question: "What is the result of 10 % 3 ?", opt1: "3", opt2: "1", opt3: "0", opt4: "3.33", ans: "1" },
  { question: "What does x++ do?", opt1: "Doubles x", opt2: "Adds 1 to x", opt3: "Subtracts 1 from x", opt4: "Squares x", ans: "Adds 1 to x" },
  { question: "What is the result of 2 + 3 * 4 ?", opt1: "20", opt2: "24", opt3: "14", opt4: "9", ans: "14" },
  { question: "What is the result of 'Hello' + ' ' + 'World' ?", opt1: "HelloWorld", opt2: "Hello World", opt3: "Hello + World", opt4: "Error", ans: "Hello World" },

  // Ch 9: prompts
  { question: "What does prompt() return when the user types something?", opt1: "The text as a string", opt2: "A boolean", opt3: "Always a number", opt4: "undefined", ans: "The text as a string" },

  // Ch 10-14: if statements, comparison, conditions
  { question: "Which operator checks that BOTH value and type are equal?", opt1: "=", opt2: "==", opt3: "===", opt4: "!=", ans: "===" },
  { question: "Which keyword adds a second condition after an if?", opt1: "elseif", opt2: "else if", opt3: "then", opt4: "otherwise", ans: "else if" },
  { question: "Which operator means AND in a condition?", opt1: "&&", opt2: "||", opt3: "!", opt4: "&", ans: "&&" },
  { question: "What is a nested if statement?", opt1: "An if with no condition", opt2: "An if placed inside another if", opt3: "An if that repeats", opt4: "An if inside a function name", ans: "An if placed inside another if" },

  // Ch 15-17: arrays
  { question: "What is the index of the first element in an array?", opt1: "1", opt2: "-1", opt3: "0", opt4: "first", ans: "0" },
  { question: "Which array method adds an element to the END of an array?", opt1: "push()", opt2: "pop()", opt3: "shift()", opt4: "unshift()", ans: "push()" },
  { question: "Which array method can remove or insert elements at any position?", opt1: "splice()", opt2: "join()", opt3: "length()", opt4: "concat()", ans: "splice()" },

  // Ch 18-20: for loops
  { question: "How many times does for (var i = 0; i < 3; i++) run?", opt1: "2", opt2: "3", opt3: "4", opt4: "Infinite", ans: "3" },
  { question: "What does the break statement do inside a loop?", opt1: "Skips one turn", opt2: "Restarts the loop", opt3: "Exits the loop", opt4: "Deletes the loop", ans: "Exits the loop" },

  // Ch 21-25: strings
  { question: "Which method changes a string to capital letters?", opt1: "toUpperCase()", opt2: "upper()", opt3: "capitalize()", opt4: "toCaps()", ans: "toUpperCase()" },
  { question: "What is 'JavaScript'.length ?", opt1: "9", opt2: "10", opt3: "11", opt4: "12", ans: "10" },
  { question: "What does 'banana'.indexOf('n') return?", opt1: "1", opt2: "2", opt3: "3", opt4: "-1", ans: "2" },
  { question: "What does 'hello'.charAt(1) return?", opt1: "h", opt2: "e", opt3: "l", opt4: "o", ans: "e" },
  { question: "What does 'cat'.replace('c', 'b') return?", opt1: "cat", opt2: "bat", opt3: "bcat", opt4: "ctb", ans: "bat" },

  // Ch 26-30: numbers
  { question: "What does Math.round(4.6) return?", opt1: "4", opt2: "5", opt3: "4.6", opt4: "6", ans: "5" },
  { question: "Math.random() returns a number...", opt1: "from 1 to 10", opt2: "from 0 up to (not including) 1", opt3: "from 1 to 100", opt4: "that is always 0.5", ans: "from 0 up to (not including) 1" },
  { question: "What does parseInt('42px') return?", opt1: "'42px'", opt2: "NaN", opt3: "42", opt4: "0", ans: "42" },
  { question: "What does (3.14159).toFixed(2) return?", opt1: "3.14", opt2: "3.1", opt3: "3.15", opt4: "3", ans: "3.14" },

  // Ch 31-34: dates
  { question: "Which code gets the current date and time?", opt1: "Date.now.get()", opt2: "new Date()", opt3: "date()", opt4: "getDate()", ans: "new Date()" },
  { question: "Which Date method returns the 4-digit year?", opt1: "getYear()", opt2: "getFullYear()", opt3: "getYearNumber()", opt4: "year()", ans: "getFullYear()" },

  // Ch 35-38: functions
  { question: "Which keyword is used to create a function?", opt1: "func", opt2: "define", opt3: "function", opt4: "method", ans: "function" },
  { question: "Which keyword sends a value back from a function?", opt1: "send", opt2: "return", opt3: "back", opt4: "output", ans: "return" },
  { question: "A variable declared with var INSIDE a function is...", opt1: "global", opt2: "local", opt3: "constant", opt4: "undefined", ans: "local" },

  // Ch 39-40: switch
  { question: "Which keyword stops a switch from running into the next case?", opt1: "stop", opt2: "exit", opt3: "break", opt4: "end", ans: "break" },

  // Ch 41-44: while, do...while, scripts, comments
  { question: "A do...while loop always runs...", opt1: "zero times", opt2: "at least once", opt3: "exactly twice", opt4: "forever", ans: "at least once" },
  { question: "Why do we often place a script just before </body> ?", opt1: "So the HTML elements load first", opt2: "It runs faster than CSS", opt3: "It is the only legal place", opt4: "To hide the script", ans: "So the HTML elements load first" },
  { question: "How do you write a multi-line comment?", opt1: "// ... //", opt2: "/* ... */", opt3: "# ... #", opt4: "-- ... --", ans: "/* ... */" },

  // Ch 45-50: events and fields
  { question: "Which event attribute runs code when a button is clicked?", opt1: "onpress", opt2: "onhit", opt3: "onclick", opt4: "ontouch", ans: "onclick" },
  { question: "Which event fires when the mouse pointer moves over an element?", opt1: "onmouseover", opt2: "onmouseclick", opt3: "onhover", opt4: "onpoint", ans: "onmouseover" },
  { question: "How do you read the text typed in a field with id='name' ?", opt1: "document.getElementById('name').value", opt2: "document.getElementById('name').text", opt3: "document.name.get()", opt4: "getValue('name')", ans: "document.getElementById('name').value" },

  // Ch 51-57: changing the page
  { question: "Which property reads or sets the content inside a paragraph?", opt1: "innerHTML", opt2: "outerText", opt3: "textBox", opt4: "content()", ans: "innerHTML" },
  { question: "To swap an image, which property of the img element do you change?", opt1: "href", opt2: "src", opt3: "link", opt4: "image", ans: "src" },
  { question: "Which property sets the CSS class of an element?", opt1: "className", opt2: "classList()", opt3: "styleClass", opt4: "cssName", ans: "className" },
  { question: "Which code changes the text color of an element to red?", opt1: "el.color = 'red'", opt2: "el.style.color = 'red'", opt3: "el.css = 'red'", opt4: "el.text.red()", ans: "el.style.color = 'red'" },
  { question: "What does document.getElementsByTagName('p') return?", opt1: "Only the first p", opt2: "A collection of all p elements", opt3: "The text of p", opt4: "A number", ans: "A collection of all p elements" },

  // Ch 58-68: the DOM
  { question: "What does DOM stand for?", opt1: "Data Object Model", opt2: "Document Object Model", opt3: "Display Order Method", opt4: "Digital Output Mode", ans: "Document Object Model" },
  { question: "Which property gives you the parent of an element?", opt1: "parentNode", opt2: "upNode", opt3: "father", opt4: "ownerNode", ans: "parentNode" },
  { question: "Which property lists the children of an element?", opt1: "kids", opt2: "childNodes", opt3: "sons", opt4: "inside", ans: "childNodes" },
  { question: "What nodeType value means an element node?", opt1: "1", opt2: "2", opt3: "3", opt4: "9", ans: "1" },
  { question: "Which method reads the value of an attribute such as href?", opt1: "getAttribute()", opt2: "readAttr()", opt3: "fetchAttribute()", opt4: "attr()", ans: "getAttribute()" },
  { question: "Which method creates a brand new HTML element?", opt1: "document.makeElement()", opt2: "document.createElement()", opt3: "document.newTag()", opt4: "document.addElement()", ans: "document.createElement()" },
  { question: "Which method inserts a new node before an existing child?", opt1: "insertBefore()", opt2: "addFirst()", opt3: "prepend()", opt4: "putBefore()", ans: "insertBefore()" },

  // Ch 69-75: objects
  { question: "Given var car = { color: 'red' }; how do you read the color?", opt1: "car.color", opt2: "car->color", opt3: "color.car", opt4: "car(color)", ans: "car.color" },
  { question: "What is a method of an object?", opt1: "A comment", opt2: "A function stored as a property", opt3: "A loop", opt4: "A number", ans: "A function stored as a property" },
  { question: "Which keyword creates an object from a constructor function?", opt1: "create", opt2: "make", opt3: "new", opt4: "build", ans: "new" },
  { question: "What does adding a method to a prototype do?", opt1: "Makes it available to all objects of that type", opt2: "Deletes the object", opt3: "Makes it private", opt4: "Nothing", ans: "Makes it available to all objects of that type" },
  { question: "Which operator checks if an object has a property, e.g. 'color' ... car ?", opt1: "in", opt2: "has", opt3: "inside", opt4: "contains", ans: "in" },

  // Ch 76-81: browser control
  { question: "Which property gets or sets the current page URL?", opt1: "window.location.href", opt2: "window.url", opt3: "document.link", opt4: "window.address", ans: "window.location.href" },
  { question: "Which method sends the browser one page back in history?", opt1: "history.back()", opt2: "history.undo()", opt3: "window.prev()", opt4: "location.back", ans: "history.back()" },
  { question: "Which method opens a new browser window or popup?", opt1: "window.popup()", opt2: "window.open()", opt3: "window.new()", opt4: "document.open()", ans: "window.open()" },
  { question: "Which option sets the size of a window created with window.open()?", opt1: "width and height", opt2: "size and scale", opt3: "x and y", opt4: "w and h", ans: "width and height" },
  { question: "How can you tell that a popup blocker stopped window.open() ?", opt1: "The returned value is null or undefined", opt2: "The page reloads", opt3: "alert() runs automatically", opt4: "It always throws an error", ans: "The returned value is null or undefined" }
];

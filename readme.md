What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans: (1) getElementById: It's a single element object. It's finds an element by its unique id attribute.
(2) getElementsByClassName: This method seclects all elements that have a specific class name.
(3) querySelector: It's also a single element object. Find the first element that matches a CSS selector. It return a single element object.
(4) querySelectorAll: Find all elements that match a CSS like seclector. It return NodeList.


How do you create and insert a new element into the DOM?

Ans: (1) First of all creat new element. I can use the document.creatElement() method to creat a new HTML element.
(2) Add content and attributes. I can use the property like inner.HTML.
(3) Insert the element. Now my new element is ready. I use appendChild() method.



What is Event Bubbling and how does it work?

Ans: Event Bubbling is a concept of the DOM. It happens when an element receives an event and that event bubble up to its parent.
How does it work: <div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div>
1. The button itself <button id='child'>
2. The parent <div id='parent'>
3. The grand parent <div id='grandparent'> 
4. And finally <body> and <html> element.


What is Event Delegation in JavaScript? Why is it useful?

Ans: Event Delegation = A technique where I put one event listener on a parent element and use event bubbling to handle events for its child elements.
why usefull: (1) Don't need to add separate listeners to every child.
(2) Save memory and improvers perfomance.
(3) Works even for dynamically added child elements.



What is the difference between preventDefault() and stopPropagation() methods?

Ans: preventDefault() use for stop the default action of an element and stopPropagation() use for stop the event bubbling process.
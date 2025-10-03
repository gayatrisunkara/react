/* 
*
* <div id = "parent"> 
*      <div id="child">
*           <h1></h1>
*      </div>
*</div
*
*ReactElement(object) => HTML(browser understands)
*/

const parent = React.createElement(
    "div",
    {id: "parent"},
    [
    React.createElement("div", {id:'child'}, [
        React.createElement("h1", {}, "I am H1 Tag"),
        React.createElement("h2", {}, "I am H2 Tag"),
    ]),
     React.createElement("div", {id:'child2'}, [
        React.createElement("h1", {}, "I am H1 Tag"),
        React.createElement("h2", {}, "I am H2 Tag"),
    ]),
])
  
  
//   const heading = React.createElement("h1", 
//     {id:'heading', xyz:'abc'},
//     "Hello world from React!");

    console.log(parent) //gives object
    const root = ReactDOM.createRoot(document.getElementById("root"));

    root.render(parent); // it is responsible to take this object to h1 and puting it above the browser.
import React from "react";
import ReactDOM from "react-dom/client";




// React Element
const Heading = ( <h1 id="heading">Namaste bhai react bhai</h1> );

// React component  -> 
  
// class based components

// functional components 

const HeadingComponent = () => {
  
  return <h1 className="heading">Namaste React functional component</h1>

}

const elem = <span>React Element</span>
// this is called component composition 
const HeadingComponent2 = () => (
   <div id="container">
    <HeadingComponent/>
  <h1 className="heading">Namaste React fucntional Component 2</h1>
   </div>
 )

 const number = 1000;
const HeadingComponent3 = () => (
   <div id="container">
     {
       number
     }
     {
      elem
     }
  <h1 className="heading">Namaste React fucntional Component 2</h1>
   </div>
 )



const root = ReactDOM.createRoot(document.getElementById("root"));


// root.render(Heading) 

root.render(<HeadingComponent3 />)
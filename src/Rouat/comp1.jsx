import React, {createContext, useContext}from "react";
import { useState } from "react";


function Comp1() {
  return (
    <Grandparent />
  );
}

const ToyContext = createContext();

function Grandparent() {
  const [toy, setToy] = useState("Доп");

  return (
    <ToyContext.Provider value={toy}>
      <Parent />
    </ToyContext.Provider>
  );
}

function Parent() {
  return <Child />;
}

function Child() {
  const toy = useContext(ToyContext);

  return (
    <p>Менің ойыншығым: {toy}</p>
  );
}

export default Comp1;
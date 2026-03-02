import React from 'react';

/*
  1️⃣ On crée une interface pour typer les props
*/
interface GreetingProps {
  name: string;
}

/*
  2️⃣ On type le composant avec React.FC
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name} !</div>;
};

export default Greeting;
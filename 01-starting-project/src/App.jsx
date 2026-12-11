import { useState } from 'react';
import Header from "./components/header";
import UserInput from "./components/UserInput"

// Starting Values
const INITIAL_USER_INPUT = {
  initialInvestment: 0,
  annualInvestment: 0,
  expectedReturn: 0,
  duration: 0,
};

function App() {
  const [userInput, setUserInput] = useState(INITIAL_USER_INPUT);

  function handleInputChange(inputIdentifier, newValue){
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: + newValue,
      };
    });
  }

  return (
    <h1>Investment Calculator</h1>
  );
  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleInputChange} />
      RESULTS
    </>
  );
}

export default App

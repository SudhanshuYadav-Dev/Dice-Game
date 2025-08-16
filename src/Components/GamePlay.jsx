import { useState } from "react";
import NumberSelector from "./NumberSelector";
import RoleDice from "./RoleDice";
import TotalScore from "./TotalScore";
import styled from "styled-components";
import { Button, OutlineButton } from "../styled/Button";
import Rules from "./Rules";
function GamePlay() {
  const [Score, setScore] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setcurrentDice] = useState(1);
  const [Error, setError] = useState("");
  const [ShowRules, setShowRules] = useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };
  const roleDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }
    let randomNumber = generateRandomNumber(1, 7);
    setcurrentDice((prev) => randomNumber);
    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 1);
    }
    setSelectedNumber();
  };
  const resetScoreHandler = () => {
    setScore(0);
  };
  const toggleRuleBox = () => {
    setShowRules((prev) => !prev);
  };
  return (
    <>
      <MainContainer>
        <div className="top_section">
          <TotalScore Score={Score}></TotalScore>
          <NumberSelector
            Error={Error}
            setError={setError}
            selectedNumber={selectedNumber}
            setSelectedNumber={setSelectedNumber}
          ></NumberSelector>
        </div>
        <RoleDice currentDice={currentDice} roleDice={roleDice}></RoleDice>
        <div className="btns">
          <OutlineButton onClick={resetScoreHandler}>Reset Score</OutlineButton>
          <Button onClick={toggleRuleBox}>Show Rules</Button>
        </div>
        {ShowRules && <Rules></Rules>}
      </MainContainer>
    </>
  );
}
export default GamePlay;
const MainContainer = styled.main`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;

  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
    gap: 20px;
    margin-bottom: 30px;
  }

  .btns {
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: center;
    margin-top: 30px;
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    padding: 15px;

    .top_section {
      flex-direction: column;
      align-items: center;
      gap: 30px;
      margin-bottom: 20px;
    }

    .btns {
      margin-top: 20px;
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    padding: 10px;

    .top_section {
      gap: 20px;
    }

    .btns {
      gap: 15px;
    }
  }
`;

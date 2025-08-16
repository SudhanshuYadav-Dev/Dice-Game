import styled from "styled-components";

const RoleDice = ({ currentDice, roleDice }) => {
  return (
    <>
      <DiceContainer>
        <div className="dice" onClick={roleDice}>
          <img src={`/images/dice_${currentDice}.png`} alt="dice" />
        </div>
        <p>Click on Dice to roll</p>
      </DiceContainer>
    </>
  );
};

export default RoleDice;
const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 50px;
  cursor: pointer;
  gap: 20px;

  .dice {
    transition: transform 0.2s ease;

    &:hover {
      transform: scale(1.05);
    }

    img {
      max-width: 100%;
      height: auto;
      max-height: 200px;
    }
  }

  p {
    font-size: 24px;
    font-weight: 500;
    text-align: center;
    margin: 0;
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    margin-top: 30px;
    gap: 15px;

    .dice img {
      max-height: 180px;
    }

    p {
      font-size: 20px;
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    margin-top: 20px;
    gap: 10px;

    .dice img {
      max-height: 150px;
    }

    p {
      font-size: 18px;
    }
  }
`;

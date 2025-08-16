import React from "react";
import styled from "styled-components";

const Rules = () => {
  return (
    <>
      <RulesContainer>
        <div className="RuleBox">
          <h4>How to Play dice Game</h4>
          <p>Select any number</p>
          <p>Click on dice image</p>
          <p>
            after click on dice if selected number is equal to dice number you
            will get some point as dice
          </p>
          <p>if you get wrong guess then 1 point will be deducated</p>
        </div>
      </RulesContainer>
    </>
  );
};

export default Rules;
const RulesContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 20px 0;

  .RuleBox {
    background-color: pink;
    padding: 20px;
    width: 800px;
    max-width: 90%;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

    h4 {
      margin: 10px 0px;
      font-size: 24px;
      color: #333;
    }

    p {
      margin: 8px 0;
      font-size: 16px;
      line-height: 1.5;
      color: #555;
    }
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    padding: 15px 0;

    .RuleBox {
      padding: 15px;
      width: 90%;

      h4 {
        font-size: 20px;
      }

      p {
        font-size: 15px;
      }
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    padding: 10px 0;

    .RuleBox {
      padding: 12px;
      width: 95%;

      h4 {
        font-size: 18px;
      }

      p {
        font-size: 14px;
        margin: 6px 0;
      }
    }
  }
`;

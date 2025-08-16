import React from "react";
import styled from "styled-components";
const TotalScore = ({ Score }) => {
  return (
    <ScoreContainer>
      <h1>{Score}</h1>
      <p>Total Score</p>
    </ScoreContainer>
  );
};

export default TotalScore;
const ScoreContainer = styled.div`
  max-width: 200px;
  text-align: center;

  h1 {
    font-size: 80px;
    line-height: 100px;
    margin: 0;
  }

  p {
    font-size: 24px;
    font-weight: 500;
    margin-top: -10px;
    margin-bottom: 0;
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    h1 {
      font-size: 60px;
      line-height: 70px;
    }

    p {
      font-size: 20px;
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    h1 {
      font-size: 50px;
      line-height: 60px;
    }

    p {
      font-size: 18px;
    }
  }
`;

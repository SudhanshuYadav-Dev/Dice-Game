import React, { useState } from "react";
import styled from "styled-components";
const NumberSelector = ({
  setError,
  Error,
  selectedNumber,
  setSelectedNumber,
}) => {
  let arrofNumber = [1, 2, 3, 4, 5, 6];
  function NumberSelectorHandler(value) {
    setSelectedNumber(value);
    setError("");
  }
  return (
    <NumberSelectedContainer>
      <p className="error">{Error}</p>
      <div className="flex">
        {arrofNumber.map((value, i) => (
          <Box
            $isSelected={value === selectedNumber}
            key={i}
            onClick={() => NumberSelectorHandler(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectedContainer>
  );
};

export default NumberSelector;
const NumberSelectedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  gap: 15px;

  .flex {
    display: flex;
    gap: 26px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .error {
    color: #df2727;
    text-align: center;
    font-size: 16px;
  }

  p {
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    margin: 0;
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    .flex {
      gap: 20px;
    }

    p {
      font-size: 18px;
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    .flex {
      gap: 15px;
    }

    p {
      font-size: 16px;
    }

    .error {
      font-size: 14px;
    }
  }
`;

const Box = styled.div`
  height: 60px;
  width: 60px;
  border: 2px solid black;
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 500;
  background-color: ${(props) => (props.$isSelected ? "black" : "white")};
  color: ${(props) => (!props.$isSelected ? "black" : "white")};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    height: 50px;
    width: 50px;
    font-size: 18px;
  }
`;

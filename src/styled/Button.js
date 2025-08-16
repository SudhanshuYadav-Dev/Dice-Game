import styled from "styled-components";

export const Button = styled.button`
  background-color: black;
  color: white;
  padding: 12px 20px;
  width: 220px;
  font-size: 16px;
  border-radius: 5px;
  border: none;
  transition: 0.4s ease-in-out;
  border: 1px solid black;
  cursor: pointer;

  &:hover {
    background-color: white;
    color: black;
    border: 1px solid black;
    transition: 0.3s ease-in-out;
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    width: 200px;
    padding: 10px 18px;
    font-size: 15px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    width: 180px;
    padding: 8px 16px;
    font-size: 14px;
  }
`;

export const OutlineButton = styled(Button)`
  background-color: white;
  color: black;
  border: 1px solid black;

  &:hover {
    background-color: black;
    color: white;
    border: 1px solid white;
    transition: 0.3s ease-in-out;
  }
`;

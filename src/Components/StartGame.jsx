import styled from "styled-components";
import { Button } from "../styled/Button";
const StartGame = ({ toggle }) => {
  return (
    <Container>
      <div className="image-container">
        <img src="/images/dices.png" alt="dice game" />
      </div>
      <div className="content">
        <h1>Dice Game</h1>
        <div className="btn">
          <Button onClick={toggle}>Play Now</Button>
        </div>
      </div>
    </Container>
  );
};

export default StartGame;
const Container = styled.div`
  max-width: 1180px;
  min-height: 100vh;
  display: flex;
  margin: 0 auto;
  align-items: center;
  padding: 20px;
  gap: 40px;

  .image-container {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;

    img {
      max-width: 100%;
      height: auto;
      max-height: 400px;
    }
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 30px;

    h1 {
      font-size: 80px;
      white-space: nowrap;
      margin: 0;
      line-height: 1;
    }

    .btn {
      display: flex;
      justify-content: flex-end;
    }
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 30px;
    padding: 40px 20px;

    .content {
      align-items: center;

      h1 {
        font-size: 60px;
      }

      .btn {
        justify-content: center;
      }
    }

    .image-container img {
      max-height: 300px;
    }
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    padding: 20px;
    gap: 20px;

    .content h1 {
      font-size: 40px;
    }

    .image-container img {
      max-height: 200px;
    }
  }
`;

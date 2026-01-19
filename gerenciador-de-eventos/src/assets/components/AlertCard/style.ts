import styled from "styled-components";

export const AlertContainer = styled.div<{ $bgColor: string }>`
  position: fixed;
  top: 24px;           
  left: 50%;
  transform: translateX(-50%);

  background-color: ${({ $bgColor }) => $bgColor};
  padding: 16px 20px;
  border-radius: 8px;

  display: flex;
  align-items: center;
  gap: 12px;

  font-family: "Inter", sans-serif; 
  font-size: 14px;

  min-width: 280px;
  max-width: 90%;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  z-index: 9999;

  animation: slideDown 0.3s ease-out;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translate(-50%, -10px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%);
    }
  }
`;

export const IconImage = styled.img`
  width: 28px;
  height: 28px;
`;

export const AlertText = styled.span`
  font-size: 14px;
  color: #333;
  flex: 1;
`;

export const CloseBtn = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #555;
  line-height: 1;

  &:hover {
    color: #000;
  }
`;
import styled from "styled-components";

export const Color = {
  Primary: "#23357b",
  Secondary: "#2D939C",
  Accent: "#172331",
  TextDark: "#1f1f1f",
  TextLight: "#ffffff",
  TextMuted: "#888888",
  Border: "#e2e8f0",
  Background: "#f8fafc",
};

const breakpoints = {
  mobile: "600px",
};


export const Overlay = styled.div`
  position: fixed;
  inset: 0;

  background: rgba(23, 35, 49, 0.6);

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 16px;
  z-index: 1000;
`;

export const ModalContainer = styled.div`

  * {
    box-sizing: border-box;
  }

  width: 100%;
  max-width: 520px;

  background: ${Color.TextLight};
  border-radius: 24px;
  padding: 32px;

  display: flex;
  flex-direction: column;
  gap: 16px;

  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  @media (max-width: ${breakpoints.mobile}) {
    padding: 20px;
  }
`;

export const Title = styled.h2`
  text-align: center;
  margin: 0 0 8px;

  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.4px;

  color: ${Color.Accent};
`;

export const Field = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;

/* ================= INPUT ================= */

export const Input = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 16px;

  border-radius: 14px;
  border: 1px solid ${Color.Border};

  background: ${Color.Background};
  font-size: 14px;
  color: ${Color.TextDark};

  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${Color.Secondary};
    background: ${Color.TextLight};
    box-shadow: 0 0 0 3px rgba(45, 147, 156, 0.12);
  }
`;

export const UploadField = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const UploadInput = styled.input`
  width: 100%;
  font-size: 13px;
  color: ${Color.TextMuted};

  &::file-selector-button {
    height: 48px;
    padding: 0 16px;
    margin-right: 12px;

    border-radius: 14px;
    border: 1px solid ${Color.Border};

    background: ${Color.TextLight};
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background: ${Color.Background};
      border-color: ${Color.Secondary};
    }
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
`;

export const SaveButton = styled.button`
  flex: 1;
  height: 44px;

  border-radius: 22px;
  border: none;

  background: linear-gradient(
    135deg,
    ${Color.Accent},
    ${Color.Secondary}
  );

  color: ${Color.TextLight};
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export const CancelButton = styled.button`
  flex: 1;
  height: 44px;

  border-radius: 22px;
  border: 1px solid ${Color.Border};

  background: transparent;
  color: ${Color.Accent};

  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${Color.Accent};
  }
`;
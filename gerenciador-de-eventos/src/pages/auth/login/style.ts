import styled from "styled-components";
import { Link } from "react-router-dom";

export const Color = {
  Primary: "#23357b",
  Secondary: "#2D939C",
  Accent: "#172331",
  TextDark: "#1f1f1f",
  TextLight: "#ffffff",
  TextMuted: "#888888",
};

const breakpoints = {
  tablet: "900px",
  mobile: "600px",
};

export const PageContainer = styled.div`
  position: fixed;
  inset: 0;

  width: 100vw;
  height: 100dvh;

  background: linear-gradient(135deg, #273c8f, #2D939C, #273c8f);

  display: flex;
  justify-content: center;
  align-items: center;

  overflow: hidden;
`;

export const MainCard = styled.div`
  width: 100%;
  max-width: 1000px;
  height: 560px;
  max-height: 100%;

  background: linear-gradient(135deg, #172331, #172331, #2D939C);
  border-radius: 18px;
  overflow: hidden;

  display: flex;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    width: 100%;
    height: 100%;
    border-radius: 0;
  }

  @media (max-width: ${breakpoints.mobile}) {
    width: 100%;
    height: 100%;
    border-radius: 0;
  }
`;

export const LeftSide = styled.div`
  flex: 1.2;
  padding: 70px 60px;
  color: #ffffff;

  display: flex;
  flex-direction: column;
  justify-content: center;

  h1 {
    font-size: 44px;
    margin-bottom: 20px;
    font-weight: 700;
  }

  p {
    max-width: 420px;
    line-height: 1.7;
    font-size: 20px;
    opacity: 0.95;
  }

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

export const RightSide = styled.div`
  flex: 1;
  background: #ffffff;

  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: ${breakpoints.tablet}) {
    background: transparent;
    padding: 16px;
  }
`;

export const LoginCard = styled.div`
  width: 100%;
  max-width: 360px;
  padding: 40px 32px;
  background: #ffffff;
  border-radius: 20px;

  @media (max-width: 900px) {
    max-width: 340px;
    padding: 32px 24px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 600px) {
    max-width: 300px;
    padding: 28px 20px;
  }
`;

export const LoginTitle = styled.h2`
  text-align: center;
  margin-bottom: 28px;
  font-size: 20px;
  letter-spacing: 1px;
  font-weight: 700;
  color: ${Color.Accent};
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

export const Field = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 16px;
`;

export const Input = styled.input`
  width: 100%;
    height: 46px;
    padding: 0 16px;
  
    border-radius: 22px;
    border: 1px solid #e0e0e0;
    background: #f7f7fb;
  
    font-size: 14px;
    box-sizing: border-box;
  
    &:focus {
      outline: none;
      border-color: ${Color.Accent};
      background: ${Color.TextLight};
    }
  `;

export const PasswordInput = styled(Input)`
  padding-right: 48px;
`;

export const ToggleButton = styled.button`
   position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);

  width: 32px;
  height: 32px;

  background: none;
  border: none;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 18px;
    height: 18px;
    color: #999;
    pointer-events: none;
  }
`;

export const Button = styled.button`
  height: 46px;
  border-radius: 24px;
  border: none;
  cursor: pointer;
  font-size: 13.5px;

  background: linear-gradient(135deg, ${Color.Accent}, ${Color.Secondary});
  color: #ffffff;
  font-weight: 600;

  &:hover {
    opacity: 0.9;
  }
`;

export const LinkButton = styled(Link)`
  margin-top: 18px;
  text-align: center;

  font-size: 15.5px;
  color: ${Color.TextMuted};
  text-decoration: none;

  span {
    color: ${Color.Accent};
    font-weight: 600;
  }

  &:hover span {
    text-decoration: underline;
  }
`;
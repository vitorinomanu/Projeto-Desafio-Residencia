import styled from "styled-components";

export const Colors = {
  Primary: "#23357b",
  Secondary: "#2D939C",
  Accent: "#172331",
  White: "#ffffff",
  TextMuted: "#777",
  Border: "#e5e5e5",
  Background: "#f4f6fb",
};

export const PageContainer = styled.div`
  min-height: 100vh;
  background: ${Colors.Background};
  padding-top: 64px; 

  @media (max-width: 768px) {
    padding-top: 60px;
  }
`;

export const NavbarContainer = styled.nav`
  width: 100%;
  height: 64px;
  background: ${Colors.White};
  border-bottom: 1px solid ${Colors.Border};
  
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;

  @media (max-width: 768px) {
    height: 60px;
    padding: 0 16px;
  }
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  img {
    height: clamp(36px, 6vw, 45px); 
    width: auto;
  }
`;

export const NavbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 15px; 
`;

export const CreateButton = styled.button`
  height: 34px;
  padding: 0 14px;
  border-radius: 18px;
  border: none;

  background: linear-gradient(
    135deg,
    ${Colors.Primary},
    ${Colors.Secondary}
  );

  color: ${Colors.White};
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 12px;
    padding: 0 12px;
  }
`;

export const Profile = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  z-index: 200;
`;

export const ProfileButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px; 
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
`;

export const MenuIcon = styled.span`
  font-size: 20px;
  display: flex;
  align-items: center;
  color: ${Colors.Accent};
`;

export const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #325fad;
  color: ${Colors.White};

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 13px;
  font-weight: bold;
  flex-shrink: 0;
`;

export const ProfileDropdown = styled.div`
  position: absolute;
  top: 50px;
  right: 0;

  background: ${Colors.White};
  border-radius: 12px;
  padding: 14px;
  width: 220px;
  font-family: "Inter", sans-serif;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  z-index: 1000;

  strong {
    display: block;
    margin-bottom: 4px;
    color: #172331;
    font-size: 14px;
  }

  span {
    display: block;
    color: #555;
    font-size: 12px;
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: ${Colors.Border};
  margin: 10px 0;
`;

export const LogoutButton = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  color: #d11a2a;
  cursor: pointer;
  text-align: left;
`;

export const LayoutContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
  overflow: visible;
`;

export const Content = styled.div`
  padding: 0 16px 24px;

  h1 {
    font-size: 18px;
    margin-bottom: 16px;
    color: #0d143e;
    position: relative;
  }

  h1::after {
    content: "";
    display: block;
    width: 115px;
    height: 3px;
    background: linear-gradient(
      135deg,
      ${Colors.Primary},
      ${Colors.Secondary}
    );
    margin-top: 3px;
    border-radius: 2px;
  }

  @media (min-width: 768px) {
    h1 {
      font-size: 20px;
    }
  }
`;

export const Banner = styled.div`
  margin: 16px 0;
  padding: 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, ${Colors.Primary}, ${Colors.Secondary});
  color: ${Colors.White};
  display: flex;
  flex-direction: column;
  justify-content: center;

  h2 { font-size: 18px; margin: 0; }
  p { margin-top: 6px; font-size: 13px; }

  @media (min-width: 768px) {
    margin: 24px 0;
    min-height: 220px;
    border-radius: 20px;
    padding: 24px;
    h2 { font-size: 22px; }
    p { font-size: 14px; }
  }
`;

export const EventsGrid = styled.div`
  display: grid;
  gap: 20px;
  margin-top: 24px;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
`;

export const EventCard = styled.div`
  position: relative;
  background: ${Colors.White};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
`;

export const EventImage = styled.img`
  width: 100%;
  height: 140px;
  object-fit: cover;

  @media (min-width: 768px) {
    height: 160px;
  }
`;

export const EventInfo = styled.div`
  padding: 12px;
  position: relative;
  min-height: 50px; 

  strong {
    display: block;
    font-size: 14px;
    margin-bottom: 4px;
    color: ${Colors.Accent};
  }

  span {
    display: block;
    font-size: 12px;
    color: ${Colors.TextMuted};
  }
`;

export const CardActions = styled.div`
  position: absolute;
  bottom: 8px; 
  right: 8px;  
  display: flex;
  gap: 6px;
`;

export const ActionButton = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: none;
  background: ${Colors.White};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  img, svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    transform: scale(1.05);
    background-color: #f8f9fa;
  }
`;
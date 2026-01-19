import styled from "styled-components";

export const BannerContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto 24px;

  display: flex;
  justify-content: center;
`;

export const BannerImage = styled.img`
  width: 100%;
  border-radius: 16px;
  object-fit: cover;

  &.mobile {
    display: none;
  }
    
  @media (max-width: 768px) {
    &.web {
      display: none;
    }

    &.mobile {
      display: block;
    }
  }
`;

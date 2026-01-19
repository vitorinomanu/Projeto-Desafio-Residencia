import styled from "styled-components";

export const Color = {
  Primary: "#23357b",
  Secondary: "#2D939C",
  Accent: "#172331",
  Danger: "#c0392b",
  DangerSoft: "#fdecea",
  TextLight: "#ffffff",
  TextMuted: "#777777",
};

/* ================= OVERLAY ================= */

export const Overlay = styled.div`
  position: fixed;
  inset: 0;

  background: rgba(23, 35, 49, 0.6);

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 16px;
  z-index: 10000;
`;

/* ================= MODAL ================= */

export const ModalContainer = styled.div`
  width: 100%;
  max-width: 380px;

  background: ${Color.TextLight};
  border-radius: 24px;
  padding: 32px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
`;

/* ================= ÍCONE ================= */

export const IconWrapper = styled.div`
  width: 64px;
  height: 64px;

  border-radius: 50%;
  background: ${Color.DangerSoft};
  color: ${Color.Danger};

  display: flex;
  align-items: center;
  justify-content: center;
`;

/* ================= TEXTO ================= */

export const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: ${Color.Accent};
  text-align: center;
`;

export const Text = styled.p`
  margin: 0;
  font-size: 13.5px;
  color: ${Color.TextMuted};
  text-align: center;
  line-height: 1.5;
`;

/* ================= BOTÕES ================= */

export const ButtonGroup = styled.div`
  width: 100%;
  display: flex;
  gap: 12px;
  margin-top: 12px;
`;

export const CancelButton = styled.button`
  flex: 1;
  height: 42px;

  border-radius: 22px;
  border: 1px solid #d0d0d0;

  background: transparent;
  color: ${Color.Accent};
  font-size: 13.5px;
  cursor: pointer;

  &:hover {
    border-color: ${Color.Accent};
  }
`;

export const DeleteButton = styled.button`
  flex: 1;
  height: 42px;

  border-radius: 22px;
  border: none;

  background: linear-gradient(
    135deg,
    #c0392b,
    #e74c3c
  );

  color: ${Color.TextLight};
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
import React from "react";
import {
  Overlay,
  ModalContainer,
  IconWrapper,
  Title,
  Text,
  ButtonGroup,
  CancelButton,
  DeleteButton,
} from "./style";

interface ConfirmDeleteModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const AlertIcon = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <circle cx="12" cy="16" r="1" />
  </svg>
);

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  onConfirm,
  onCancel,
}) => {
  return (
    <Overlay>
      <ModalContainer>
        <IconWrapper>
          <AlertIcon />
        </IconWrapper>

        <Title>Excluir evento</Title>

        <Text>
          Deseja realmente excluir este evento?
          <br />
          Esta ação não poderá ser desfeita.
        </Text>

        <ButtonGroup>
          <CancelButton onClick={onCancel}>
            Cancelar
          </CancelButton>

          <DeleteButton onClick={onConfirm}>
            Excluir
          </DeleteButton>
        </ButtonGroup>
      </ModalContainer>
    </Overlay>
  );
};

export default ConfirmDeleteModal;
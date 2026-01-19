import { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import {
  AlertContainer,
  IconImage,
  AlertText,
  CloseBtn,
} from "./style";

import iconCheck from "../../done.png";
import iconError from "../../alert.png";
import iconInfo from "../../info.png";
import iconWarn from "../../warning.png";

export type AlertVariant = "success" | "error" | "warning" | "info";

interface AlertCardProps {
  variant: AlertVariant;
  text: string;
  onClose?: () => void;
}

const ALERT_CONFIG = {
  success: {
    bgColor: "#E8F5E9",
    icon: iconCheck,
  },
  error: {
    bgColor: "#FFEBEE",
    icon: iconError,
  },
  warning: {
    bgColor: "#FFF8E1",
    icon: iconWarn,
  },
  info: {
    bgColor: "#E1F5FE",
    icon: iconInfo,
  },
};

const AlertCard = ({ variant, text, onClose }: AlertCardProps) => {
  const [visible, setVisible] = useState(true);

  const { bgColor, icon } = ALERT_CONFIG[variant];

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const content = (
    <AlertContainer $bgColor={bgColor}>
      <CloseBtn onClick={handleClose}>&times;</CloseBtn>
      <IconImage src={icon} alt={variant} />
      <AlertText>{text}</AlertText>
    </AlertContainer>
  );

  return ReactDOM.createPortal(
    content,
    document.getElementById("alert-root") || document.body
  );
};

export default AlertCard;
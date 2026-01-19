import React, { useEffect, useState } from "react";
import {
  Overlay,
  ModalContainer,
  Title,
  Field,
  Input,
  UploadField,
  UploadInput,
  ButtonGroup,
  SaveButton,
  CancelButton,
} from "./style";

import type { Event } from "../../../service/eventService";

interface EventModalProps {
  onClose: () => void;
  onSave: (data: {
    title: string;
    location: string;
    date: string;
    imageBase64?: string;
  }) => void;
  onValidationError: (message: string) => void; 
  eventToEdit: Event | null;
}

const EventModal: React.FC<EventModalProps> = ({
  onClose,
  onSave,
  onValidationError,
  eventToEdit,
}) => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [imageBase64, setImageBase64] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (eventToEdit) {
      setTitle(eventToEdit.title);
      setLocation(eventToEdit.location);
      setDate(eventToEdit.date);
      setImageBase64(eventToEdit.imageBase64);
    } else {
      setTitle("");
      setLocation("");
      setDate("");
      setImageBase64(undefined);
    }
  }, [eventToEdit]);

  const handleImageChange = (file: File | null) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!title.trim() || !location.trim() || !date) {
      onValidationError("Preencha todos os campos"); 
      return;
    }

    onSave({
      title,
      location,
      date,
      imageBase64,
    });
  };

  return (
    <Overlay>
      <ModalContainer>
        <Title>
          {eventToEdit ? "Editar Evento" : "Cadastrar Evento"}
        </Title>

        <Field>
          <Input
            type="text"
            placeholder="Título do evento"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Field>

        <UploadField>
          <UploadInput
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleImageChange(e.target.files?.[0] || null)
            }
          />
        </UploadField>

        <Field>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>

        <Field>
          <Input
            type="text"
            placeholder="Localização"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </Field>

        <ButtonGroup>
          <CancelButton onClick={onClose}>
            Cancelar
          </CancelButton>

          <SaveButton onClick={handleSave}>
            {eventToEdit ? "Salvar alterações" : "Salvar"}
          </SaveButton>
        </ButtonGroup>
      </ModalContainer>
    </Overlay>
  );
};

export default EventModal;
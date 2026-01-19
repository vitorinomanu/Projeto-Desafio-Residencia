import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AlertCard from "../../assets/components/AlertCard";
import ConfirmDeleteModal from "../../assets/components/DeleteModal";

import {
  PageContainer,
  LayoutContainer,
  NavbarContainer,
  Logo,
  NavbarRight,
  CreateButton,
  Profile,
  ProfileButton,
  MenuIcon,
  Avatar,
  ProfileDropdown,
  Divider,
  LogoutButton,
  Banner,
  Content,
  EventsGrid,
  EventCard,
  EventImage,
  EventInfo,
  CardActions,
  ActionButton,
} from "./style";

import logo from "../../assets/Wings Logo.png";
import iconEdit from "../../assets/LapisColor.png";
import iconDelete from "../../assets/LixeiraColor.png";
import EventModal from "../../assets/components/EventModal/Index";

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../../service/eventService";

import type { Event } from "../../service/eventService";

interface EventFormData {
  title: string;
  location: string;
  date: string;
  imageBase64?: string;
}

interface User {
  name?: string;
  email?: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login", { replace: true });
    return null;
  }

  const [openProfile, setOpenProfile] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const [events, setEvents] = useState<Event[]>([]);
  const [eventToEdit, setEventToEdit] = useState<Event | null>(null);
  const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const [alert, setAlert] = useState<{
    type: "success" | "error" | "warning" | "info";
    message: string;
  } | null>(null);


  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setUser(null);
      return;
    }

    try {
      setUser(JSON.parse(storedUser));
    } catch {
      setUser(null);
    }
  }, []);

  const safeUser = {
    name:
      typeof user?.name === "string" && user.name.trim()
        ? user.name
        : "Usuário",
    email:
      typeof user?.email === "string" && user.email.trim()
        ? user.email
        : "email não informado",
  };

  const avatarLetter = safeUser.name.charAt(0).toUpperCase();

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch {
        setAlert({
          type: "error",
          message: "Erro ao carregar eventos",
        });
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const handleSaveEvent = async (data: EventFormData) => {
    try {
      let saved: Event;

      if (eventToEdit) {
        saved = await updateEvent(eventToEdit.id, data);
        setEvents((prev) =>
          prev.map((e) => (e.id === saved.id ? saved : e))
        );
      } else {
        saved = await createEvent(data);
        setEvents((prev) => [...prev, saved]);
      }

      setAlert({
        type: "success",
        message: "Evento salvo com sucesso!",
      });

      setOpenModal(false);
      setEventToEdit(null);
    } catch {
      setAlert({
        type: "error",
        message: "Erro ao salvar evento",
      });
    }
  };

  const handleEditEvent = (event: Event) => {
    setEventToEdit(event);
    setOpenModal(true);
  };

  const handleRequestDelete = (event: Event) => {
    setEventToDelete(event);
    setOpenDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!eventToDelete) return;

    try {
      await deleteEvent(eventToDelete.id);
      setEvents((prev) =>
        prev.filter((e) => e.id !== eventToDelete.id)
      );

      setAlert({
        type: "success",
        message: "Evento excluído com sucesso!",
      });
    } catch {
      setAlert({
        type: "error",
        message: "Erro ao excluir evento",
      });
    } finally {
      setOpenDeleteModal(false);
      setEventToDelete(null);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {alert && (
        <AlertCard
          variant={alert.type}
          text={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <PageContainer>

        <NavbarContainer>
          <Logo>
            <img src={logo} alt="Logo" />
          </Logo>

          <NavbarRight>
            <CreateButton
              onClick={() => {
                setEventToEdit(null);
                setOpenModal(true);
              }}
            >
              Criar evento
            </CreateButton>

            <Profile>
              <ProfileButton
                type="button"
                onClick={() => setOpenProfile((prev) => !prev)}
              >
                <MenuIcon>☰</MenuIcon>
                <Avatar>{avatarLetter}</Avatar>
              </ProfileButton>

              {openProfile && (
                <ProfileDropdown>
                  <strong>{safeUser.name}</strong>
                  <span>{safeUser.email}</span>
                  <Divider />
                  <LogoutButton onClick={handleLogout}>
                    Sair
                  </LogoutButton>
                </ProfileDropdown>
              )}
            </Profile>
          </NavbarRight>
        </NavbarContainer>

        <LayoutContainer>
          <Banner>
            <h2>Crie e gerencie seus eventos</h2>
            <p>Organize eventos de forma simples e rápida</p>
          </Banner>

          <Content>
            <h1>Seus Eventos</h1>

            {loading && <p>Carregando eventos...</p>}

            {!loading && events.length === 0 && (
              <p>Nenhum evento cadastrado ainda.</p>
            )}

            <EventsGrid>
              {events.map((event) => (
                <EventCard key={event.id}>
                  {event.imageBase64 && (
                    <EventImage src={event.imageBase64} />
                  )}

                  <EventInfo>
                    <strong>{event.title}</strong>
                    <span>{event.location}</span>
                    <span>{event.date}</span>
                  </EventInfo>

                  <CardActions>
                    <ActionButton onClick={() => handleEditEvent(event)}>
                      <img src={iconEdit} alt="Editar" />
                    </ActionButton>

                    <ActionButton
                      onClick={() => handleRequestDelete(event)}
                    >
                      <img src={iconDelete} alt="Excluir" />
                    </ActionButton>
                  </CardActions>
                </EventCard>
              ))}
            </EventsGrid>
          </Content>
        </LayoutContainer>
      </PageContainer>

      {openModal && (
        <EventModal
          eventToEdit={eventToEdit}
          onSave={handleSaveEvent}
          onClose={() => {
            setOpenModal(false);
            setEventToEdit(null);
          }}
          onValidationError={(message) =>
            setAlert({ type: "warning", message })
          }
        />
      )}

      {openDeleteModal && eventToDelete && (
        <ConfirmDeleteModal
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setOpenDeleteModal(false);
            setEventToDelete(null);
          }}
        />
      )}
    </>
  );
};

export default Home;
import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../../../service/api";
import AlertCard from "../../../assets/components/AlertCard";

import {
  PageContainer,
  MainCard,
  LeftSide,
  RightSide,
  RegisterCard,
  RegisterTitle,
  Form,
  Field,
  Input,
  PasswordInput,
  Button,
  LinkButton,
  RequirementsList,
  ToggleButton,
} from "./style";

const EyeIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-7-10-7" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [viewPassword, setViewPassword] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error" | "warning" | "info";
    message: string;
  } | null>(null);

  const requirements = {
    minimo: password.length >= 8,
    maiuscula: /[A-Z]/.test(password),
    minuscula: /[a-z]/.test(password),
    especial: /[@$!%*?&]/.test(password),
    numero: /\d/.test(password),
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setAlert({ type: "warning", message: "Preencha todos os campos" });
      return;
    }

    if (password !== confirmPassword) {
      setAlert({ type: "error", message: "As senhas não conferem" });
      return;
    }

    const validPassword =
      requirements.minimo &&
      requirements.maiuscula &&
      requirements.minuscula &&
      requirements.especial &&
      requirements.numero;

    if (!validPassword) {
      setAlert({
        type: "warning",
        message: "A senha não atende aos requisitos",
      });
      return;
    }

    setIsLoading(true);

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        confirmPassword,
      });

      setAlert({
        type: "success",
        message: "Cadastro realizado com sucesso!",
      });

      setTimeout(() => navigate("/login"), 1200);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setAlert({
          type: "error",
          message: error.response?.data?.mensagem || "Erro ao cadastrar",
        });
      } else {
        setAlert({ type: "error", message: "Erro inesperado" });
      }
    } finally {
      setIsLoading(false);
    }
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
        <MainCard>
          <LeftSide>
            <h1>Crie sua conta</h1>
            <p>
              Cadastre-se para planejar, organizar e gerenciar seus eventos de
              forma simples, rápida e eficiente.
            </p>
          </LeftSide>

          <RightSide>
            <RegisterCard>
              <RegisterTitle>Cadastro</RegisterTitle>

              <Form onSubmit={handleSubmit}>
                <Field>
                  <Input
                    type="text"
                    placeholder="Nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </Field>

                <Field>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </Field>

                <Field>
                  <PasswordInput
                    type={viewPassword ? "text" : "password"}
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    required
                  />

                  <ToggleButton
                    type="button"
                    onClick={() => setViewPassword(!viewPassword)}
                  >
                    {viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </ToggleButton>
                </Field>

                <Field>
                  <PasswordInput
                    type={viewPassword ? "text" : "password"}
                    placeholder="Confirmar senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  <ToggleButton
                    type="button"
                    onClick={() => setViewPassword(!viewPassword)}
                  >
                    {viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </ToggleButton>
                </Field>

                <RequirementsList>
                  <li className={requirements.minimo ? "atendido" : ""}>
                    Mínimo de 8 caracteres.
                  </li>
                  <li className={requirements.maiuscula ? "atendido" : ""}>
                    Uma letra maiúscula.
                  </li>
                  <li className={requirements.minuscula ? "atendido" : ""}>
                    Uma letra minúscula.
                  </li>
                  <li className={requirements.especial ? "atendido" : ""}>
                    Um símbolo especial.
                  </li>
                  <li className={requirements.numero ? "atendido" : ""}>
                    Um número.
                  </li>
                </RequirementsList>

                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Cadastrando..." : "Cadastrar"}
                </Button>

                <LinkButton to="/">
                  Já possui uma conta? <span>Faça login</span>
                </LinkButton>
              </Form>
            </RegisterCard>
          </RightSide>
        </MainCard>
      </PageContainer>
    </>
  );
};

export default Register;
import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../../service/auth";
import AlertCard from "../../../assets/components/AlertCard";

import {
  PageContainer,
  MainCard,
  LeftSide,
  RightSide,
  LoginCard,
  LoginTitle,
  Field,
  Form,
  PasswordInput,
  Input,
  Button,
  LinkButton,
  ToggleButton,
} from "./style";

const EyeIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-7-10-7" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [viewPassword, setViewPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error" | "warning" | "info";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!email || !password) {
      setAlert({ type: "warning", message: "Preencha email e senha" });
      return;
    }

    try {
      setIsLoading(true);

      localStorage.clear();

      await login(email, password);

      setAlert({
        type: "success",
        message: "Login realizado com sucesso!",
      });

      navigate("/home", { replace: true });
    } catch (error: any) {
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Email ou senha inválidos",
      });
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
            <h1>Bem-vindo!</h1>
            <p>
              Plataforma simples e eficiente para criar e gerenciar eventos.
            </p>
          </LeftSide>

          <RightSide>
            <LoginCard>
              <LoginTitle>Login</LoginTitle>

              <Form onSubmit={handleSubmit}>
                <Field>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </Field>

                <Field>
                  <PasswordInput
                    type={viewPassword ? "text" : "password"}
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />

                  <ToggleButton
                    type="button"
                    onClick={() => setViewPassword(!viewPassword)}
                  >
                    {viewPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </ToggleButton>
                </Field>

                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Entrando..." : "Entrar"}
                </Button>

                <LinkButton to="/cadastro">
                  Não tem conta? <span>Cadastre-se</span>
                </LinkButton>
              </Form>
            </LoginCard>
          </RightSide>
        </MainCard>
      </PageContainer>
    </>
  );
};

export default Login;
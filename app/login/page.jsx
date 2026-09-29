"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { TextoContainer } from "../components/TextoContainer";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function logar() {
    if (
      email.length < 5 ||
      !email.includes("@") ||
      !email.includes(".") ||
      senha.length < 4
    ) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      email: email,
      senha: senha,
    });

    fetch("http://localhost:3000/cliente/logar", {
      method: "POST",
      body: body,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        alert("Login realizado com sucesso!");

        console.log(data.data)
        localStorage.setItem("cliente", JSON.stringify(data.data));

        if(data.data.email == "admin@admin.com") router.push("/administrador");
        else router.push("/navegar");
      })
      .catch((e) => alert(e));
  }

  return (
    <main>
      <TextoContainer />
      <div id="painel-container">
        <Image width={170} height={170} src={"/images/logo.png"} alt="logo" />
        <div className="paineis" id="painel-laranja" />
        <div className="paineis" id="painel-vermelho">
          <div id="header">
            <Link href="/login" id="active">
              Login
            </Link>
            <Link href="/cadastro">Cadastro</Link>
          </div>
          <div id="conteudo">
            <h1>
              Bem-Vindo de <span id="laranja">volta!</span>
            </h1>
            <div id="formulario">
              <div id="usuario" className="campo">
                <label htmlFor="campo-usuario">Usuário</label>
                <input
                  type="text"
                  id="campo-usuario"
                  placeholder="Digite seu email"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
              </div>
              <div id="senha" className="campo">
                <label htmlFor="campo-senha">Senha</label>
                <input
                  type="password"
                  id="campo-senha"
                  placeholder="Digite sua senha"
                  onChange={(e) => {
                    setSenha(e.target.value);
                  }}
                />
              </div>
              <Link href="/esqueceu-sua-senha" id="esqueceu-sua-senha">
                Esqueceu sua senha?
              </Link>
              <div id="entrar-container">
                <button id="entrar" onClick={logar}>
                  Entrar
                </button>
                <p>
                  Ainda não tem uma conta?
                  <Link href="/cadastro"> Cadastre-se</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

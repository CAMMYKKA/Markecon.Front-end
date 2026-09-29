"use client";
import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { TextoContainer } from "../components/TextoContainer";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Cadastro() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [torre, setTorre] = useState("");
  const [apt, setApt] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");

  async function cadastrar() {
    if (
      nome.length < 3 ||
      email.length < 5 ||
      !email.includes("@") ||
      !email.includes(".") ||
      senha.length < 4 ||
      confirmacaoSenha != senha
    ) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      nome: nome,
      email: email,
      torre: torre,
      apt: apt,
      senha: senha,
    });

    fetch("http://localhost:3000/cliente", {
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
        alert("Cadastro realizado com sucesso!");
        router.push("/login");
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
            <Link href="/login">Login</Link>
            <Link href="/cadastro" id="active">
              Cadastro
            </Link>
          </div>
          <div id="conteudo">
            <div id="formulario">
              <div id="nome" className="campo">
                <label htmlFor="campo-nome">Nome</label>
                <input
                  type="text"
                  id="campo-nome"
                  onChange={(e) => {
                    setNome(e.target.value);
                  }}
                  placeholder="Digite seu nome completo"
                />
              </div>
              <div id="email" className="campo">
                <label htmlFor="campo-usuario">Email</label>
                <input
                  type="text"
                  id="campo-email"
                  placeholder="Digite seu email"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
              </div>
              <div id="endereco" className="campo">
                <label htmlFor="campo-torre">Endereço</label>
                <div>
                  <input
                    type="number"
                    id="campo-torre"
                    placeholder="Torre"
                    onChange={(e) => {
                      setTorre(e.target.value);
                    }}
                  />
                  <input
                    type="number"
                    id="campo-apartamento"
                    placeholder="Apartamento"
                    onChange={(e) => {
                      setApt(e.target.value);
                    }}
                  />
                </div>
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
              <div id="confirmacao-senha" className="campo">
                <label htmlFor="campo-confirmacao-senha">
                  Confirmação de Senha
                </label>
                <input
                  type="password"
                  id="campo-confirmacao-senha"
                  placeholder="Digite sua senha"
                  onChange={(e) => {
                    setConfirmacaoSenha(e.target.value);
                  }}
                />
              </div>
              <div id="cadastrar-container">
                <button id="cadastrar" onClick={cadastrar}>
                  Cadastrar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

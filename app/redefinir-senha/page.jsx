"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { TextoContainer } from "../components/TextoContainer";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EsqueceuSuaSenha() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");

  async function redefinirSenha(){

    if (
      senha.length < 4 ||
      confirmacaoSenha != senha
    ) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      senha: senha,
      email: email
    });

    fetch("http://localhost:3000/cliente", {
      method: "PATCH",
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
        alert("Redefinição de senha realizado com sucesso!");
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
            <Link href="/esqueceu-sua-senha" id="active">
              Redefinir Senha
            </Link>
          </div>
          <div id="conteudo">
            <div id="formulario">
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
              <div id="confirmar-container">
                <button id="confirmar" onClick={redefinirSenha}>Confirmar</button>
                <Link href="/login">Voltar</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

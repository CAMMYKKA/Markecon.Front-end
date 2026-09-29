"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { TextoContainer } from "../components/TextoContainer";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EsqueceuSuaSenha() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  async function validar() {
    if (email.length < 5 || !email.includes("@") || !email.includes(".")) {
      alert("dados invalidos!");
      return;
    }

    fetch(`http://localhost:3000/cliente/busca?email=${email}`)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        if (data.length < 1) {
          alert("cliente não encontrado");
          return;
        }
       
        router.push(`/redefinir-senha?email=${email}`);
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
              <div id="confirmar-container">
                <button id="confirmar" onClick={validar}>
                  Confirmar
                </button>
                <Link href="/login">Voltar</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

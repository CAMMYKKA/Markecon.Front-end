"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";

export default function Cadastro() {
  return (
    <main>
      <div id="texto-container">
        <div>
          <h1>MARKECON</h1>
          <h2>DO CONDOMíNIO</h2>
        </div>

        <p id="subtitulo">
          A praticidade que <span id="sublinhado">você</span>{" "}
          <span id="laranja">merece!</span>
        </p>
        <p>
          Seu mercado parceiro completo, com <br></br>preços especiais e entrega
          dentro do condomínio.
        </p>
      </div>
      <div id="painel-container">
        <Image width={170} height={170} src={"/images/logo.png"} alt="logo" />
        <div className="paineis" id="painel-laranja" />
        <div className="paineis" id="painel-vermelho">
          <div id="header">
            <Link href="#">Login</Link>
            <Link href="#" id="active">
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
                  placeholder="Digite seu nome completo"
                />
              </div>
              <div id="email" className="campo">
                <label htmlFor="campo-usuario">Email</label>
                <input
                  type="text"
                  id="campo-email"
                  placeholder="Digite seu email"
                />
              </div>
              <div id="endereco" className="campo">
                <label htmlFor="campo-torre">Endereço</label>
                <div>
                  <input type="text" id="campo-torre" placeholder="Torre" />
                  <input
                    type="text"
                    id="campo-apartamento"
                    placeholder="Apartamento"
                  />
                </div>
              </div>
              <div id="senha" className="campo">
                <label htmlFor="campo-senha">Senha</label>
                <input
                  type="password"
                  id="campo-senha"
                  placeholder="Digite sua senha"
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
                />
              </div>
              <div id="cadastrar-container">
                <button id="cadastrar">Cadastrar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

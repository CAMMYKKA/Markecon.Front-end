"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";

export default function Login() {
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
            <Link href="#" id="active">
              Login
            </Link>
            <Link href="#">Cadastro</Link>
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
                />
              </div>
              <div id="senha" className="campo">
                <label htmlFor="campo-senha">Senha</label>
                <input
                  type="password"
                  id="campo-senha"
                  placeholder="Digite sua senha"
                />
              </div>
              <Link href="/esqueceu-sua-senha" id="esqueceu-sua-senha">
                Esqueceu sua senha?
              </Link>
              <div id="entrar-container">
                <button id="entrar">Entrar</button>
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

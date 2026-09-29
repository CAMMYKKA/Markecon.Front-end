"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { Header } from "../../components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function EditarCliente() {
  const [cliente, setCliente] = useState();
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [nome, setNome] = useState("");
  const [torre, setTorre] = useState("");
  const [apt, setApt] = useState("");

  async function editar() {
    if (!nome || !torre || !apt) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      email: email,
      nome: nome,
      torre: torre,
      apt: apt,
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
        alert("Edição de cliente realizado com sucesso!");
        router.push("/administrador");
      })
      .catch((e) => alert(e));
  }

    async function deletar() {
    const body = JSON.stringify({
      email: email,
    });

    fetch("http://localhost:3000/cliente", {
      method: "DELETE",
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
        alert("Deleçao de cliente realizado com sucesso!");
        router.push("/administrador");
      })
      .catch((e) => alert(e));
  }

  useEffect(() => {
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
        const cli = data[0];
        if (!cli) throw new Error("cliente nao encontrado");

        setNome(cli.nome);
        setTorre(cli.torre);
        setApt(cli.apt);
      })
      .catch((e) => alert(e));
  }, []);

  useEffect(() => {
    const item = localStorage.getItem("cliente");
    if (item && JSON.parse(item).email == "admin@admin.com") {
      setCliente(JSON.parse(item));
    } else {
      router.push("/login");
    }
  }, []);

  return (
    <main>
      <div id="header">
        <div id="lado-esquerdo">
          <Image width={60} height={60} src={"/images/logo.png"} alt="logo" />
          <div className="header-textos">
            <h1>Markecon</h1>
            <h2>Seu mercado do condomínio</h2>
          </div>
        </div>
        <div id="lado-direito">
          <Link href="/administrador">ADM</Link>
        </div>
      </div>

      <div className="container-branco">
        <div className="painel-cinza">
          <div className="paineis-lado">
            <div className="lado-esquerdo">
              <div className="header">
                <h1> Editar Clientes </h1>
                <div className="buttons">
                  <button id="add-produtos" onClick={editar}>
                    <span>+</span>Salvar edição
                  </button>
                  <button id="add-produtos" onClick={deletar}>
                    Deleçao edição
                  </button>
                </div>
              </div>
              <div className="conteudo">
                <label>Nome do Cliente</label>
                <input
                  type="text"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira o nome do produto"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                  }}
                />
                <label>Torre</label>
                <input
                  type="number"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira a quantidade do produto"
                  value={torre}
                  onChange={(e) => {
                    setTorre(e.target.value);
                  }}
                />
                <label>Apartamento</label>
                <input
                  type="number"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira a quantidade do produto"
                  value={apt}
                  onChange={(e) => {
                    setTorre(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

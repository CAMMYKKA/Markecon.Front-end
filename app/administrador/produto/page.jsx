"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { Header } from "../../components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function InserirProduto() {
  const [cliente, setCliente] = useState();
  const [produtos, setProdutos] = useState([]);
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estoque, setEstoque] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("");

  async function inserir() {
    if (!nome || !categoria || !estoque || !preco || !imagem) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      nome: nome,
      categoria: categoria,
      estoque: estoque,
      preco: preco,
      imagem: imagem,
    });

    fetch("http://localhost:3000/produto", {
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
        alert("Inserção de produto realizado com sucesso!");
        router.push("../administrador");
      })
      .catch((e) => alert(e));
  }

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
          <Image
            width={60}
            height={60}
            src={"/images/logo.png"}
            alt="logo"
          ></Image>
          <div className="header-textos">
            <h1>Markecon</h1>
            <h2>Seu mercado do condomínio</h2>
          </div>
        </div>
      </div>

      <div className="container-branco">
        <div className="painel-cinza">
          <div className="paineis-lado">
            <div className="lado-esquerdo">
              <div className="header">
                <h1> Cadastrar Produtos </h1>
                <button id="add-produtos" onClick={inserir}>
                  <span>+</span>Cadastrar produto
                </button>
              </div>
              <div className="conteudo">
                <label>Nome do Produto</label>
                <input
                  type="text"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira o nome do produto"
                  onChange={(e) => {
                    setNome(e.target.value);
                  }}
                ></input>

                <label> Categoria </label>
                <input
                  type="text"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira a categoria do produto"
                  onChange={(e) => {
                    setCategoria(e.target.value);
                  }}
                ></input>

                <label> Quantidade em estoque </label>
                <input
                  type="number"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira a quantidade do produto"
                  onChange={(e) => {
                    setEstoque(e.target.value);
                  }}
                ></input>

                <label>Preço</label>
                <input
                  type="number"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira o preço unitário do produto"
                  onChange={(e) => {
                    setPreco(e.target.value);
                  }}
                ></input>

                <label>Imagem</label>
                <input
                  type="text"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira o caminho local da imagem do produto"
                  onChange={(e) => {
                    setImagem(e.target.value);
                  }}
                ></input>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

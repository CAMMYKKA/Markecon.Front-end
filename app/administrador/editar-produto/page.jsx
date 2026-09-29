"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { Header } from "../../components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function EditarProduto() {
  const [cliente, setCliente] = useState();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estoque, setEstoque] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("");

  async function editar() {
    if (!nome || !categoria || !estoque || !preco || !imagem) {
      alert("dados invalidos!");
      return;
    }

    const body = JSON.stringify({
      id: Number(id),
      nome: nome,
      categoria: categoria,
      estoque: estoque,
      preco: preco,
      imagem: imagem,
    });

    fetch("http://localhost:3000/produto", {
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
        alert("Edição de produto realizado com sucesso!");
        router.push("/administrador");
      })
      .catch((e) => alert(e));
  }

  async function deletar() {
    const body = JSON.stringify({
      id: Number(id),
    });

    fetch("http://localhost:3000/produto", {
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
        alert("Deleçao de produto realizado com sucesso!");
        router.push("/administrador");
      })
      .catch((e) => alert(e));
  }

  useEffect(() => {
    fetch(`http://localhost:3000/produto/busca?id=${id}`)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        const prod = data[0];
        if (!prod) throw new Error("produto nao encontrado");

        setNome(prod.nome);
        setCategoria(prod.categoria);
        setEstoque(prod.estoque);
        setPreco(prod.preco);
        setImagem(prod.imagem);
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
                <h1> Editar Produtos </h1>
                <div className="buttons">
                  <button id="add-produtos" onClick={editar}>
                    <span>+</span>Salvar edição
                  </button>
                  <button id="add-produtos" onClick={deletar}>
                    Deletar produto
                  </button>
                </div>
              </div>
              <div className="conteudo">
                <label>Nome do Produto</label>
                <input
                  type="text"
                  className="produto-inputs"
                  name="nome-produto"
                  placeholder="insira o nome do produto"
                  value={nome}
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
                  value={categoria}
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
                  value={estoque}
                  onChange={(e) => {
                    setEstoque(e.target.value);
                  }}
                ></input>

                <label>Preço</label>
                <input
                  type="number"
                  className="produto-inputs"
                  name="nome-produto"
                  value={preco}
                  placeholder="insira o preço unitário do produto"
                  onChange={(e) => {
                    setPreco(e.target.value);
                  }}
                ></input>

                <label>Imagem</label>
                <input
                  type="text"
                  className="produto-inputs"
                  value={imagem}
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

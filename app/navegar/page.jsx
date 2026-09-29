"use client";
import Link from "next/link";
import "./page.css";
import Image from "next/image";
import { Header } from "../components/Header";
import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import React from "react";

export default function Navegar() {
  const [cliente, setCliente] = useState();
  const [produtos, setProdutos] = useState([[]]);
  const router = useRouter();

  useEffect(() => {
    const item = localStorage.getItem("cliente");
    if (item) {
      setCliente(JSON.parse(item));
    } else {
      router.push("/login");
    }
  }, []);

  useEffect(() => {
    fetch(`http://localhost:3000/produto`)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        const agrupado = Object.groupBy(data, (item) => item.categoria);
        setProdutos(agrupado);
        console.log(agrupado);
      })
      .catch((e) => alert(e));
  }, []);

  function adicionarCarrinho(produto) {
    if (localStorage.getItem("carrinho") === null) {
      localStorage.setItem("carrinho", "[]");
    }

    const carrinho = JSON.parse(localStorage.getItem("carrinho"));
    carrinho.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }

  return (
    <main>
      <Header />
      <div className="container-branco">
        <div id="painel-vermelho">
          <Image
            width={510}
            height={430}
            src={"/images/frutas.png"}
            alt="frutas na sacola"
          />
          <div className="links-vermelhos-esquerdo">
            <Link href="#" className="link-texto-menor">
              Hortifruti
            </Link>
            <Link href="#" className="link-texto-maior">
              Açougue e Peixaria
            </Link>
            <Link href="#" className="link-texto-maior">
              Frios e Laticinios
            </Link>
            <Link href="#" className="link-texto-menor">
              Mercearia
            </Link>
          </div>
          <div className="links-vermelhos-direito">
            <Link href="#" className="link-texto-menor">
              Padaria
            </Link>
            <Link href="#" className="link-texto-maior">
              Doces e Guloseimas
            </Link>
            <Link href="#" className="link-texto-maior">
              Higiene e Limpeza
            </Link>
            <Link href="#" className="link-texto-menor">
              Congelados
            </Link>
          </div>
          <Image
            id="logo"
            width={262}
            height={262}
            src={"/images/logo-maior.png"}
            alt="logo"
          />
          <Image
            id="frutas"
            width={414}
            height={285}
            src={"/images/frutas-vermelhas.png"}
            alt="frutas vermelhas"
          />
        </div>
        <div className="painel-cinza">
          {Object.entries(produtos).map((grupo, index) => {
            return (
              <div key={index} className="produto-categoria">
                <h1>{grupo[0]}</h1>
                <div className="container-produto">
                  {grupo[1].map((prod, index) => (
                    <div className="produto" key={prod.id}>
                      <Image
                        src={`${prod.imagem}`}
                        width={200}
                        height={170}
                        alt={prod.nome}
                      />
                      <div className="produto-texto">
                        <div>
                          <h1>{prod.preco}</h1>
                          <button onClick={() => adicionarCarrinho(prod)}>
                            +
                          </button>
                        </div>
                        <h2>{prod.nome}</h2>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

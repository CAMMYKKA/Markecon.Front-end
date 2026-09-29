"use client";

import Link from "next/link";
import "./page.css";
import Image from "next/image";
import { Header } from "../components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Perfil() {
  const [cliente, setCliente] = useState();
  const [compras, setCompras] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const item = localStorage.getItem("cliente");
    if (item) {
      setCliente(JSON.parse(item));

      console.log(item);
    } else {
      router.push("/login");
    }
  }, []);

  useEffect(() => {
    if(!cliente) return;

    fetch(`http://localhost:3000/compra/busca?clienteId=${cliente?.id}`)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        setCompras(data);
      })
      .catch((e) => alert(e));
  }, [cliente]);

  if (!cliente) return;
  return (
    <main>
      <Header />
      <div className="container-branco">
        <div id="painel-vermelho">
          <div id="perfil">
            
            <div>
              <h1>{cliente.nome}</h1>
              <div>
                <div>
                  Torre {cliente.torre}
                </div>
                <div>
                  Apartamento {cliente.apt}
                </div>
                <div>
                  {cliente.email}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="conteudo-container">
          <div id="meus-pedidos">
            <h1>Meus pedidos</h1>
            {compras.map((c, index) => (
              <div className="pedido" key={index}>
                <Image
                  width={40}
                  height={50}
                  src={"/images/sacolinha.png"}
                  alt="Sacola"
                />
                <div>
                  <h1>Pedido {c.id}</h1>
                  <h2>R$ {c.valor}</h2>
                </div>
              </div>
            ))}
          </div>
          <Image
            width={700}
            height={450}
            src={"/images/comidinha.png"}
            alt="Comidas"
          />
        </div>
      </div>
    </main>
  );
}

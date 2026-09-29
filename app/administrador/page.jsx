"use client";

import Image from "next/image";
import "./page.css";
import Link from "next/link";
import { Header } from "../components/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Administrador() {
  const [cliente, setCliente] = useState();
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [filtroProduto, setFiltroProduto] = useState("");
  const [filtroCliente, setFiltroCliente] = useState("");
  const router = useRouter();

  useEffect(() => {
    const item = localStorage.getItem("cliente");
    if (item && JSON.parse(item).email == "admin@admin.com") {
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
        setProdutos(data);
      })
      .catch((e) => alert(e));
  }, []);

  useEffect(() => {
    fetch(`http://localhost:3000/cliente`)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || err.message);
          });
        }
        return response.json();
      })
      .then((data) => {
        setClientes(data);
      })
      .catch((e) => alert(e));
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
          <div className="painel-cima">
            <h1> Bem vindo ao Painel do Administrador!</h1>
            <a>
              Gerencie os produtos e clientes do seu negócio no mesmo lugar.
            </a>
          </div>
          <div className="paineis-lado">
            <div className="lado-esquerdo">
              <div className="header">
                <h1> Produtos </h1>
                <Link id="add-produtos" href="/administrador/produto">
                  <span>+</span>Inserir produto
                </Link>
              </div>
              <div className="conteudo">
                <input
                  type="text"
                  id="buscar-produto"
                  name="buscar"
                  placeholder="Buscar produto..."
                  onChange={(e) => setFiltroProduto(e.target.value)}
                />

                <table className="tabela">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Produto</th>
                      <th>Categoria</th>
                      <th>Preço</th>
                      <th>Estoque</th>
                      <th>Editar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {produtos
                      .filter((p) =>
                        p.nome.toLowerCase().includes(filtroProduto),
                      )
                      .map((produto) => (
                        <tr key={produto.id}>
                          <td>{produto.id}</td>
                          <td>{produto.nome}</td>
                          <td>{produto.categoria}</td>
                          <td>{produto.preco}</td>
                          <td>{produto.estoque}</td>

                          <td>
                            <Link
                              href={`/administrador/editar-produto?id=${produto.id}`}
                            >
                              Editar
                            </Link>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="lado-direito">
              <h1>Clientes</h1>
              <input
                type="text"
                id="buscar-cliente"
                name="buscar-produto"
                placeholder="Buscar cliente..."
                onChange={(e) => setFiltroCliente(e.target.value)}
              />
              <table className="tabela">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Torre - Apt</th>
                    <th>Saldo Devedor</th>
                    <th>Editar</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes
                    .filter((c) => c.nome.toLowerCase().includes(filtroCliente))
                    .map((cliente) => (
                      <tr key={cliente.id}>
                        <td>{cliente.id}</td>
                        <td>{cliente.nome}</td>
                        <td>{cliente.email}</td>
                        <td>
                          {cliente.torre} - {cliente.apt}
                        </td>
                        <td>R$ {cliente.saldo_devedor}</td>

                        <td>
                          <Link
                            href={`/administrador/editar-cliente?email=${cliente.email}`}
                          >
                            Editar
                          </Link>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useState } from "react";

export function Header() {
  const [abrir, setAbrir] = useState(false);
  const [carrinho, setCarrinho] = useState([]);
  const [cliente, setCliente] = useState();

  useEffect(() => {
    const item = localStorage.getItem("cliente");
    if (item) {
      setCliente(JSON.parse(item));
    } else {
      router.push("/login");
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("carrinho") === null) {
      localStorage.setItem("carrinho", "[]");
    }

    const carrinho = JSON.parse(localStorage.getItem("carrinho"));

    setCarrinho(carrinho);
  }, []);

  function getQuantidade(produto) {
    return carrinho.filter((prod) => prod.nome == produto.nome).length;
  }

  function getUnicos(carrinho) {
    const unicos = new Set();
    const produtosUnicos = carrinho.filter((prod) => {
      if (unicos.has(prod.id)) return false;
      unicos.add(prod.id);
      return true;
    });

    return produtosUnicos;
  }

  function getTotal(carrinho) {
    let soma = 0;

    carrinho.map((prod) => (soma += prod.preco));

    return soma;
  }

  function adicionarCarrinho(produto) {
    if (localStorage.getItem("carrinho") === null) {
      localStorage.setItem("carrinho", "[]");
    }

    const carrinho = JSON.parse(localStorage.getItem("carrinho"));
    carrinho.push(produto);
    setCarrinho(carrinho);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }

  function removerDoCarrinho(produto) {
    if (localStorage.getItem("carrinho") === null) {
      localStorage.setItem("carrinho", "[]");
    }

    const carrinho = JSON.parse(localStorage.getItem("carrinho"));
    const indice = carrinho.findIndex((prod) => prod.nome == produto.nome);
    carrinho.splice(indice, 1);
    setCarrinho(carrinho);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }

  async function comprar() {
    if (!cliente || !cliente.email || !carrinho || !carrinho.length) {
      alert("dados invalidos ou carrinho vazio!");
      return;
    }

    const carrinhoCorreto = getUnicos(carrinho).map((prod) => {
      return {
        id: prod.id,
        quantidade: getQuantidade(prod),
      };
    });

    const body = JSON.stringify({
      cliente: cliente.email,
      produtos: carrinhoCorreto,
    });

    fetch("http://localhost:3000/compra", {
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
        alert("Compra realizada com sucesso!");
        setCarrinho([]);
        localStorage.setItem("carrinho", "[]");
      })
      .catch((e) => alert(e));
  }

  return (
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
      <div id="lado-direito">
        <Link href="/navegar" className="sublinhado">
          Navegar
        </Link>
        <Link href="/perfil" className="sublinhado">
          Perfil
        </Link>
        <button id="carrinho" onClick={() => setAbrir(!abrir)}>
          Carrinho
          <Image
            width={24}
            height={24}
            src={"/images/carrinho2.png"}
            alt="carrinho"
          ></Image>
        </button>
      </div>
      {abrir ? (
        <div id="carrinho-modal">
          <div id="produto-container">
            {getUnicos(carrinho).map((prod, index) => (
              <div className="produto" key={index}>
                {prod.nome}
                <div>
                  <button onClick={() => removerDoCarrinho(prod)}>-</button>
                  {getQuantidade(prod)}
                  <button onClick={() => adicionarCarrinho(prod)}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div id="valores">
            <div>
              <h1>TOTAL</h1>
              <p>R$ {getTotal(carrinho).toFixed(2)}</p>
            </div>
            <button onClick={comprar}>Confirmar Pagamento</button>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}

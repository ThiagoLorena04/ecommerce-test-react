import React from 'react'
import styles from "./Produtos.module.css";
import { Link } from 'react-router-dom';
import { Head } from '../Head/Head';

export const Produtos = () => {

  const [produtos, setProdutos] = React.useState(null)

  React.useEffect(() => {
    fetch("https://ranekapi.origamid.dev/json/api/produto")
    .then(respose => respose.json())
    .then(json => setProdutos(json));
  }, []);

  if (produtos ===  null) return null;
  return (
    <section className={styles.produtos + " animeLeft"}>
      <Head
        title="Page | Produtos" 
        description="Produtos gerais."
      />
      {produtos.map((produto) => ( 
      <Link to={`produto/${produto.id}`} key={produto.id}>
        <img className={styles.imgProds} src={produto.fotos[0].src} alt={produto.fotos[0].titulo} />
        <h1 className={styles.nome}>{produto.nome}</h1>
      </Link>))}
    </section>
  )
}

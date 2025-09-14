import React from 'react'
import styles from "./Produto.module.css"
import { useParams } from 'react-router-dom';
import { Head } from '../Head/Head';

export const Produto = () => {
  const [produto, setProduto] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const {id} = useParams();

  React.useEffect(() => {
    async function fetchProduto(url) {
      try {
        setLoading(true)
        const response = await fetch(url);
        const json = await response.json();
        setProduto(json)
      // eslint-disable-next-line no-unused-vars
      } catch (erro){
        setError("Um erro ocorreu")
      } finally {
        setLoading(false)
      }

    }
    fetchProduto(`https://ranekapi.origamid.dev/json/api/produto/${id}`)
  }, [id]);

  if(loading) return <div className="loading"></div>
  if(error) return <p>{error}</p>
  if(produto === null) return null
  return (
    <section className={styles.produto + " animeLeft"}>
      <Head title={`Page | ${produto.nome}`} 
      description={`Paga | esse é um produto: ${produto.nome}`}
      />
      <div>
        {produto.fotos.map(foto => 
        <img className={styles.imgProd} key={foto.src} 
        src={foto.src} 
        alt={foto.titulo}/>)}
      </div>
      <div>
        <h1 className={styles.nome}>{produto.nome}</h1>
        <span className={styles.preco}>R$ {produto.preco}</span>
        <p className={styles.descricao}>{produto.descricao}</p>
      </div>
    </section>
  )
}

import React from 'react'
import styles from './Contato.module.css'
import foto from "../../assets/contato.jpg"
import { Head } from '../Head/Head'

export const Contato = () => {
  return (
    <section className={styles.contato + " animeLeft"}>
      <Head title="Page | Contato" description="Entre em contato" />
      <img className={styles.foto} src={foto} alt="Máquina de escrever" />
      <div>
        <h1>Entre em contato.</h1>
        <ul className={styles.dados}>
          <li>thiago@gmail.com</li>
          <li>90992-9283</li>
          <li>Rua Alaíde de Nascimento, 216</li>
        </ul>
      </div>
    </section>
  )
}

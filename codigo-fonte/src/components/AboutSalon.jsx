import Image from "next/image";
import { FiCheck } from "react-icons/fi";

const features = [
  "Profissionais experientes",
  "Produtos de qualidade",
  "Atendimento personalizado",
  "Ambiente acolhedor",
];

export default function AboutSalon() {
  return (
    <section className="about" id="sobre" aria-labelledby="about-title">
      <div className="about-container">
        <div className="about-visual">
          <div className="about-photo about-photo-main">
            <Image
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800"
              alt="Cabeleireira secando o cabelo de uma cliente"
              fill
              sizes="(max-width: 760px) 90vw, (max-width: 1320px) 40vw, 530px"
            />
          </div>
          <div className="about-photo about-photo-detail">
            <Image
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=480"
              alt="Cadeira e bancada de um salão de beleza"
              fill
              sizes="(max-width: 760px) 1px, (max-width: 1320px) 16vw, 210px"
            />
          </div>
        </div>

        <div className="about-content">
          <p className="about-overline">Nossa história</p>
          <h2 className="about-title" id="about-title">
            Há mais de <span>25 anos</span>, cuidando da sua beleza
          </h2>
          <p className="about-description">
            No salão da Cida, cada atendimento começa com uma conversa para
            entender o que você deseja e encontrar o cuidado que combina com você.
          </p>

          <ul className="about-list">
            {features.map((feature) => (
              <li key={feature}>
                <FiCheck aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <a className="btn-primary about-cta" href="#services">
            Conheça nossos serviços
          </a>
        </div>
      </div>
    </section>
  );
}

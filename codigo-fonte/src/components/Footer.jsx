"use client";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { handleWhatsappClick } from "../utils/whatsapp";

const whatsappUrl = "https://wa.me/5581986848017";
const phoneUrl = "tel:+558132710803";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">Cida Cabeleireira</h2>
          <p className="footer-bio">
            Elevando o padrão de beleza e bem-estar há mais de 25 anos.
            Sua essência, nossa maior inspiração.
          </p>
          <div className="footer-socials">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp aria-hidden="true" />
            </a>
            <a href={phoneUrl} aria-label="Ligar para o salão">
              <FiPhone aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h3>Navegação</h3>
          <ul className="footer-list">
            <li><Link href="/">Início</Link></li>
            <li><Link href="#services">Serviços</Link></li>
            <li><Link href="#sobre">Sobre Nós</Link></li>
            <li><Link href="#contato">Localização</Link></li>
          </ul>
        </nav>

        <div>
          <h3>Contato Direto</h3>
          <ul className="footer-list footer-contact-list">
            <li>
              <small>WhatsApp</small>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">(81) 98684-8017</a>
            </li>
            <li>
              <small>Telefone Fixo</small>
              <a href={phoneUrl}>(81) 3271-0803</a>
            </li>
          </ul>
        </div>

        <div className="footer-contact-cta">
          <h3>Agendamento</h3>
          <p>Reserve seu horário e viva uma experiência única de cuidado.</p>
          <button
            type="button"
            className="footer-contact-btn"
            onClick={() => handleWhatsappClick("Olá Cida! Vi seu site e gostaria de agendar um atendimento.")}
          >
            Agendar agora
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Cida Cabeleireira. Todos os direitos reservados.</p>
        <a className="footer-credit" href="https://imapstories.com.br/">Desenvolvido pela Imap</a>
      </div>
    </footer>
  );
}

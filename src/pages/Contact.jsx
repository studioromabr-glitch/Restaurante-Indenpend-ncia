import React from "react";
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageIntro, ExternalLink } from "../Layout";
import { business, todayLink } from "../content";

export default function Contact() {
  return (
    <>
      <PageIntro
        label="Contato"
        title={
          <>
            Puxe uma cadeira.
            <br />
            <em>A casa é sua.</em>
          </>
        }
      >
        Uma pausa gostosa no seu dia, no coração de Valinhos. A gente espera
        você para o almoço.
      </PageIntro>
      <section className="contact-layout shell">
        <div className="contact-information">
          <div className="contact-detail">
            <MapPin size={23} />
            <div>
              <span className="eyebrow">NOSSO ENDEREÇO</span>
              <h2>
                Venha almoçar
                <br />
                <em>com a gente.</em>
              </h2>
              <address>
                Av. Independência, 114 · Centro
                <br />
                Valinhos – SP · CEP 13276-030
              </address>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 size={22} />
            <div>
              <h3>É hora do almoço.</h3>
              <p>
                Almoço até as 14h.
                <br />
                <span>Consulte os dias e horários com a equipe.</span>
              </p>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={22} />
            <div>
              <h3>Vamos conversar?</h3>
              <a className="contact-phone" href="tel:+551938696000">
                {business.phone}
              </a>
              <p>Telefone e WhatsApp do restaurante.</p>
            </div>
          </div>
          <div className="contact-actions">
            <ExternalLink className="button button--olive" href={todayLink}>
              <MessageCircle size={18} /> Chamar no WhatsApp{" "}
              <ArrowUpRight size={17} />
            </ExternalLink>
            <ExternalLink className="text-button" href={business.instagram}>
              <Camera size={17} /> Acompanhe no Instagram{" "}
              <ArrowUpRight size={15} />
            </ExternalLink>
          </div>
        </div>
        <div className="address-placard">
          <div>
            <MapPin size={21} />
            <span>SEU PONTO DE ENCONTRO EM VALINHOS</span>
          </div>
          <span className="placard-street">Avenida Independência</span>
          <strong>114</strong>
          <span className="placard-city">CENTRO · VALINHOS, SP</span>
          <ExternalLink href={business.maps} className="button button--cream">
            Abrir rota no Google Maps <ArrowUpRight size={18} />
          </ExternalLink>
        </div>
      </section>
      <section className="contact-faq shell">
        <div>
          <span className="eyebrow">PARA FACILITAR SUA VISITA</span>
          <h2>
            Ficou alguma <em>dúvida?</em>
          </h2>
        </div>
        <div className="faq-items">
          <details>
            <summary>
              Onde encontro o cardápio de hoje?
              <ChevronDown size={18} />
            </summary>
            <p>
              Os pratos, os preços e a disponibilidade aparecem na página{" "}
              <a href="/cardapio">Cardápio do dia</a>. Quando a seleção ainda
              não estiver publicada, nossa equipe pode ajudar pelo WhatsApp.
            </p>
          </details>
          <details>
            <summary>
              Posso almoçar no restaurante?
              <ChevronDown size={18} />
            </summary>
            <p>
              Sim. Venha à Av. Independência, 114, em Valinhos, para conhecer
              nosso buffet e as opções de almoço. Consulte os formatos de
              serviço e os valores com a equipe.
            </p>
          </details>
          <details>
            <summary>
              Como confirmo os dias e horários?
              <ChevronDown size={18} />
            </summary>
            <p>
              Nosso almoço vai até as 14h. Para confirmar os dias de
              atendimento, abertura e funcionamento em feriados, entre em
              contato pelo telefone ou WhatsApp (19) 3869-6000.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

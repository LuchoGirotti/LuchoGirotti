import Barra from "@/components/Barra";
import Transicion from "@/components/Transicion";
import Vinilo from "@/components/Vinilo";
import Piano from "@/components/Piano";
import EscuchandoAhora from "@/components/EscuchandoAhora";
import CopiarMail from "@/components/CopiarMail";
import { Boton, EncabezadoTema, Media } from "@/components/ui";
import {
  persona,
  ladoA,
  sirena,
  webs,
  ladoB,
  tocando,
  arqueologia,
  escucho,
  demas,
  bonus,
  creditos,
} from "@/content";

function Tracklist({ tracks }: { tracks: { id: string; codigo: string; titulo: string; nota: string }[] }) {
  return (
    <ol className="tracklist">
      {tracks.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>
            <span className="tracklist__codigo">{t.codigo}</span>
            <span className="tracklist__titulo">{t.titulo}</span>
            <span className="tracklist__nota">{t.nota}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const [saxopatas, estaPagina] = webs.proyectos;

  return (
    <>
      <a href="#lado-a" className="sr-only">Saltar al contenido</a>
      <Barra />

      <main>
        {/* ---------------- Tapa ---------------- */}
        <section id="inicio" className="section section--a tapa">
          <div className="wrap tapa__grid">
            <div>
              <p className="tapa__lg" aria-hidden>{persona.iniciales}</p>
              <h1 className="tapa__nombre">{persona.nombre}</h1>
              <p className="t-lead tapa__bajada">{persona.bajada}</p>
              <p className="tapa__cita">“{persona.cita}”</p>
            </div>
            <Vinilo className="tapa__vinilo" subtexto="LADO A" nombre="Luciano" velocidad="33 ⅓ RPM" />
          </div>
        </section>

        {/* ---------------- Lado A ---------------- */}
        <section id="lado-a" className="section section--a">
          <div className="wrap">
            <p className="eyebrow eyebrow--accent">{ladoA.etiqueta}</p>
            <h2 className="t-display" style={{ marginTop: "var(--s-7)" }}>{ladoA.titulo}</h2>
            <Tracklist tracks={ladoA.tracks} />
          </div>
        </section>

        {/* A1 · Sirena AI */}
        <section id="a1" className="section section--a">
          <div className="wrap sirena">
            <div>
              <EncabezadoTema meta={sirena.meta} titulo={sirena.titulo} />
              <p className="t-lead" style={{ marginTop: "var(--s-5)" }}>{sirena.bajada}</p>
              <div className="btn-row" style={{ marginTop: "var(--s-5)" }}>
                {sirena.links.map((l) => <Boton key={l.href} link={l} />)}
              </div>
            </div>

            <article className="mov mov--texto-izq">
              <div className="mov__texto">
                <p className="t-numeral">{sirena.proyecto.numero}</p>
                <h3 className="t-h2">{sirena.proyecto.titulo}</h3>
                <p className="t-body">{sirena.proyecto.texto}</p>
              </div>
              <Media className="mov__media ratio-wide" src={sirena.proyecto.imagen.src} alt={sirena.proyecto.imagen.alt} />
            </article>

            <article>
              <p className="t-numeral">{sirena.miParte.numero}</p>
              <h3 className="t-h2" style={{ marginTop: "var(--s-6)" }}>{sirena.miParte.titulo}</h3>
              <div className="etapas">
                {sirena.miParte.etapas.map((e) => (
                  <div key={e.anio} className="card etapa">
                    <p className="etapa__anio">{e.anio}</p>
                    <h4 className="t-h3">{e.titulo}</h4>
                    <p className="t-body">{e.texto}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="mov mov--texto-der">
              <Media className="mov__media ratio-wide" src={sirena.charla.imagen.src} alt={sirena.charla.imagen.alt} />
              <div className="mov__texto">
                <p className="t-numeral">{sirena.charla.numero}</p>
                <h3 className="t-h2">{sirena.charla.titulo}</h3>
                <p className="mov__cita">“{sirena.charla.nombre}”</p>
                <p className="t-body">{sirena.charla.texto}</p>
                <Boton link={sirena.charla.link} />
              </div>
            </article>

            <article className="mov mov--texto-izq">
              <div className="mov__texto">
                <p className="t-numeral">{sirena.tv.numero}</p>
                <h3 className="t-h2">{sirena.tv.titulo}</h3>
                <p className="t-body">{sirena.tv.texto}</p>
                <Boton link={sirena.tv.link} />
              </div>
              <Media className="mov__media ratio-wide" src={sirena.tv.imagen.src} alt={sirena.tv.imagen.alt} />
            </article>
          </div>
        </section>

        {/* A2 · Webs */}
        <section id="a2" className="section section--a">
          <div className="wrap">
            <EncabezadoTema meta={webs.meta} titulo={webs.titulo} />
            <p className="t-lead" style={{ marginTop: "var(--s-5)" }}>{webs.bajada}</p>

            <div className="proyectos">
              {[saxopatas, estaPagina].map((p) => (
                <article key={p.titulo} className="proyecto">
                  <Media src={p.imagen?.src} alt={p.imagen?.alt} vacio="Captura de este portfolio" sizes="(max-width: 760px) 100vw, 50vw" />
                  <h3 className="t-h3">{p.titulo}</h3>
                  <p className="t-body">{p.texto}</p>
                  <Boton link={p.link} />
                </article>
              ))}
            </div>

            <div className="card cta">
              <div>
                <h3 className="t-h2">{webs.cta.titulo}</h3>
                <p className="t-body" style={{ fontSize: 20 }}>{webs.cta.texto}</p>
              </div>
              <Boton primario link={{ label: webs.cta.boton, href: `mailto:${persona.email}` }} />
            </div>
          </div>
        </section>

        {/* ---------------- Dar vuelta el disco ---------------- */}
        <Transicion />

        {/* ---------------- Lado B ---------------- */}
        <section id="lado-b" className="section section--b">
          <div className="wrap">
            <p className="eyebrow eyebrow--accent">{ladoB.etiqueta}</p>
            <h2 className="ladob__titulo">{ladoB.titulo}</h2>
            <p className="t-lead" style={{ marginTop: "var(--s-6)" }}>{ladoB.bajada}</p>
            <Tracklist tracks={ladoB.tracks} />
          </div>
        </section>

        {/* B1 · Tocando */}
        <section id="b1" className="section section--b">
          <div className="wrap">
            <div className="tocando__head">
              <div>
                <EncabezadoTema meta={tocando.meta} titulo={tocando.titulo} />
                <p className="t-lead">{tocando.bajada}</p>
              </div>
              <div className="piano">
                <p className="piano__etiqueta">{tocando.piano.etiqueta}</p>
                <Media src={tocando.piano.imagen.src} alt={tocando.piano.imagen.alt} sizes="(max-width: 900px) 100vw, 520px" />
                <Piano audio={tocando.piano.audio} />
              </div>
            </div>

            <p className="eyebrow videos-label">Videos</p>
            <ul className="videos">
              {tocando.videos.map((v) => (
                <li key={v.titulo} className="video">
                  {v.youtubeId ? (
                    <div className="media ratio-16x9">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                        title={v.titulo}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <Media className="ratio-16x9" vacio="Video · próximamente" />
                  )}
                  <p className="video__titulo">{v.titulo}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* B2 · Arqueología musical */}
        <section id="b2" className="section section--b">
          <div className="wrap">
            <EncabezadoTema meta={arqueologia.meta} titulo={arqueologia.titulo} />
            <div className="dos-col">
              <div>
                <h3 className="t-h3">{arqueologia.charly.titulo}</h3>
                <p className="t-body">{arqueologia.charly.texto}</p>
                {arqueologia.charly.hallazgos.length ? (
                  <ul className="hallazgos">
                    {arqueologia.charly.hallazgos.map((h) => (
                      <li key={h.titulo}>
                        <p className="serif" style={{ fontSize: 22 }}>
                          {h.href ? <a href={h.href} target="_blank" rel="noopener noreferrer">{h.titulo} ↗</a> : h.titulo}
                          {h.anio ? <span className="muted" style={{ fontFamily: "var(--mono)", fontSize: 14 }}> · {h.anio}</span> : null}
                        </p>
                        {h.nota ? <p className="t-body" style={{ fontSize: 16 }}>{h.nota}</p> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Media className="hallazgos" vacio={arqueologia.charly.vacio} />
                )}
              </div>
              <div>
                <h3 className="t-h3">{arqueologia.letras.titulo}</h3>
                <p className="t-body">{arqueologia.letras.texto}</p>
                <Boton link={arqueologia.letras.link} />
              </div>
            </div>
          </div>
        </section>

        {/* B3 · Lo que escucho */}
        <section id="b3" className="section section--b">
          <div className="wrap">
            <div className="escucho__head">
              <EncabezadoTema meta={escucho.meta} titulo={escucho.titulo} />
              <Boton link={escucho.perfil} />
            </div>
            <EscuchandoAhora perfil={escucho.perfil.href} />
            <ul className="discos" aria-label="Discos">
              {escucho.discos.map((d) => (
                <li key={d.src}>
                  <Media src={d.src} alt={d.alt} sizes="(max-width: 900px) 33vw, 190px" className="" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* B4 · Lo demás */}
        <section id="b4" className="section section--b">
          <div className="wrap">
            <EncabezadoTema meta={demas.meta} titulo={demas.titulo} />
            <p className="t-body" style={{ marginTop: "var(--s-7)" }}>{demas.bajada}</p>
            <div className="fotos">
              {demas.fotos.map((f) => (
                <figure key={f.titulo} className="foto">
                  <Media src={f.src} alt={f.alt} posicion={f.posicion} sizes="(max-width: 760px) 100vw, 33vw" />
                  <figcaption>{f.titulo}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Bonus track ---------------- */}
        <section className="bonus" aria-label={bonus.etiqueta}>
          <p className="eyebrow">{bonus.etiqueta}</p>
          <blockquote>“{bonus.cita}”</blockquote>
          <p className="nota">{bonus.nota}</p>
        </section>
      </main>

      {/* ---------------- Créditos ---------------- */}
      <footer id="creditos" className="section section--a">
        <div className="wrap">
          <p className="eyebrow eyebrow--accent">{creditos.etiqueta}</p>
          <div className="creditos__grid">
            <div>
              <h2 className="creditos__nombre">{persona.nombreCompleto}</h2>
              <p className="creditos__firma">{creditos.firma}</p>
            </div>
            <ul className="contacto">
              <li className="contacto__mail">
                <a href={`mailto:${persona.email}`}>{persona.email}</a>
                <CopiarMail email={persona.email} />
              </li>
              {creditos.links.map((l) => (
                <li key={l.href}>
                  <a className="link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

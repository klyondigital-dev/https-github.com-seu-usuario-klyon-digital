"use client";

// Custom Logo representing the brand's tooth logo
const LogoA3 = () => (
  <img
    src="/tooth-logo.png"
    alt="Logo Clínica A3"
    className="w-7 h-7 object-contain shrink-0 mix-blend-multiply"
  />
);

export default function A3Footer() {
  const currentYear = new Date().getFullYear();
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.935105252877!2d-43.869032!3d-16.755053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xab5318db4a9bbf%3A0xadbe6e47454f7bf9!2sAv.%20Castelar%20Prates%2C%20341%20-%20Major%20Prates%2C%20Montes%20Claros%20-%20MG%2C%2039403-206!5e0!3m2!1spt-BR!2sbr!4v1718080000000";

  return (
    <footer className="relative bg-[#F4F7F5] text-[#334155] pt-24 pb-12 px-6 md:px-12 border-t border-[#0A5C4A]/10 overflow-hidden">
      {/* Background soft ambient green light */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(10,92,74,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          
          {/* Column 1: Info & Brand */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <LogoA3 />
              <span className="font-serif text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#0A5C4A] to-[#0E755E]">
                Clínica A3
              </span>
              <span className="h-5 w-[1px] bg-[#0A5C4A]/25" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#334155] font-semibold">
                Odonto
              </span>
            </div>
            <p className="text-[#475569] font-sans text-sm leading-relaxed max-w-sm font-light">
              Odontologia estética e reabilitação oral de alta performance. Tecnologia de ponta e técnicas avançadas para transformar seu sorriso em Montes Claros.
            </p>
            
            <div className="space-y-3 pt-2">
              <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#0A5C4A] font-bold">
                Responsável Técnico
              </h4>
              <p className="text-sm font-sans text-[#1E293B] font-semibold">
                Dr. Paulo Egídio Oliveira
              </p>
              <p className="text-xs font-sans text-[#475569]/80 leading-relaxed font-light">
                Inscrito no Conselho Regional de Odontologia de Minas Gerais sob o nº CRO-MG 42.784.
              </p>
            </div>
          </div>

          {/* Column 2: GEO & Contact Details */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="font-serif text-sm uppercase tracking-[0.2em] text-[#0A5C4A] border-b border-[#0A5C4A]/10 pb-2 font-bold">
              Contato & Local
            </h3>
            
            <div className="space-y-4 font-sans text-sm text-[#475569]">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#334155]/60 font-semibold block">Endereço</span>
                <p className="leading-relaxed text-[#1E293B] font-light">
                  Av. Castelar Prates, 341, Letra B<br />
                  Bairro Major Prates<br />
                  Montes Claros - MG, CEP 39403-206
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#334155]/60 font-semibold block">Telefones</span>
                <p className="space-y-1 text-[#1E293B] font-medium">
                  <a href="tel:+553832123579" className="hover:text-[#0A5C4A] transition-colors block">
                    (38) 3212-3579
                  </a>
                  <a href="https://wa.me/5538998408398" target="_blank" rel="noopener noreferrer" className="hover:text-[#0A5C4A] transition-colors block">
                    (38) 99840-8398 (WhatsApp)
                  </a>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#334155]/60 font-semibold block">Email</span>
                <a href="mailto:a3odontoestetica@hotmail.com" className="hover:text-[#0A5C4A] transition-colors block text-[#1E293B] font-medium">
                  a3odontoestetica@hotmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Styled Map Embed */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-sm uppercase tracking-[0.2em] text-[#0A5C4A] border-b border-[#0A5C4A]/10 pb-2 font-bold">
              Como Chegar
            </h3>
            {/* Double-Bezel frame for the Map */}
            <div className="p-1 rounded-[1.25rem] bg-white border border-[#0A5C4A]/10 shadow-[0_8px_25px_rgba(10,92,74,0.03)]">
              <div className="overflow-hidden rounded-[1rem] h-[180px] w-full relative">
                <iframe
                  title="Mapa da Clínica A3 Odonto e Estética em Montes Claros"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(100%) opacity(85%) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <a
              href="https://maps.app.goo.gl/tHpxwBih2M6tXG5p9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-widest text-[#0A5C4A] hover:text-[#0E755E] transition-colors pt-1 font-semibold"
            >
              <span>Abrir no Google Maps</span>
              <span>↗</span>
            </a>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-[#0A5C4A]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-[#475569]/70">
          <p>
            &copy; {currentYear} Clínica A3 Odonto e Estética. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1">
            Desenvolvido por{" "}
            <a
              href="https://klyondigital.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0A5C4A] hover:text-[#0E755E] transition-colors font-semibold"
            >
              Klyon Digital
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}

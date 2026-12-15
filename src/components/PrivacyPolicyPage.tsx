import { ArrowLeft, Mail, ShieldCheck, Trash2 } from 'lucide-react';
import type { PageView } from '../data/darkoria';

interface PrivacyPolicyPageProps {
  onNavigate: (view: PageView) => void;
}

const PRIVACY_EMAIL = 'marleymai76@gmail.com';

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate({ kind: 'home' })}
        className="mb-8 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#c9a255] uppercase hover:text-[#f3e4be] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar ao início
      </button>

      <header className="border-b border-[#c9a255]/20 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
          Documento Legal · Última atualização: Dezembro de 2026
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
          Política de Privacidade — DARKORIA
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#bdb5a7]">
          Esta página explica, de forma clara e objetiva, quais informações podem ser tratadas no
          ecossistema DARKORIA, como são protegidas e como você pode exercer seus direitos de
          privacidade e exclusão de dados.
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-[#ccc4b6] sm:text-base">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#f3e4be]">
            1. Dados que podem ser utilizados
          </h2>
          <p className="mt-3">
            O site institucional do DARKORIA funciona como portal público de informações e não
            exige cadastro para leitura. Quando você utiliza recursos conectados ao jogo ou a
            serviços online, os seguintes tipos de dados podem ser processados:
          </p>
          <ul className="mt-3 space-y-2.5 text-[#c2baab]">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c9a255]" />
              <span>
                <strong className="text-[#f0e9dc]">Autenticação e conta:</strong> endereço de
                e-mail, identificador de usuário ou nome de exibição usados para criar e acessar a
                sua conta.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c9a255]" />
              <span>
                <strong className="text-[#f0e9dc]">Progresso de jogo:</strong> personagens,
                níveis, inventário, missões concluídas, conquistas e configurações salvas.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c9a255]" />
              <span>
                <strong className="text-[#f0e9dc]">Recursos online e técnicos:</strong> registros
                técnicos essenciais (como tipo de navegador e data/hora de acesso) necessários
                para manter a estabilidade, segurança e funcionamento adequado do serviço.
              </span>
            </li>
          </ul>
        </section>

        <section className="border-t border-[#ebe6dc]/10 pt-8">
          <div className="flex items-center gap-2 text-[#c9a255]">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-display text-xl font-semibold text-[#f3e4be]">
              2. Como protegemos suas informações
            </h2>
          </div>
          <p className="mt-3">
            Toda a comunicação entre o seu navegador e o DARKORIA é protegida por criptografia em
            trânsito (<strong className="text-[#f0e9dc]">HTTPS / TLS</strong>). Os dados
            vinculados a recursos online são mantidos em serviços de nuvem com controles de acesso
            restritos e boas práticas de segurança para evitar acessos não autorizados, perda ou
            alteração indevida.
          </p>
        </section>

        <section className="border-t border-[#ebe6dc]/10 pt-8">
          <h2 className="font-display text-xl font-semibold text-[#f3e4be]">
            3. Tempo de armazenamento
          </h2>
          <p className="mt-3">
            Os dados da conta e do progresso permanecem armazenados apenas pelo tempo em que a
            conta estiver ativa ou pelo período estritamente necessário para fornecer o serviço e
            cumprir obrigações legais. Caso você solicite a exclusão, os dados vinculados à sua
            conta serão removidos de forma permanente dentro do prazo operacional aplicável (em
            regra, até 30 dias após a confirmação da solicitação), exceto eventuais registros que
            precisem ser mantidos por exigência legal ou de segurança.
          </p>
        </section>

        <section className="border-t border-[#ebe6dc]/10 pt-8">
          <h2 className="font-display text-xl font-semibold text-[#f3e4be]">
            4. Como solicitar a exclusão de conta e dados
          </h2>
          <p className="mt-3">
            Você pode solicitar a exclusão permanente da sua conta e de todos os dados associados
            a qualquer momento, sem precisar estar conectado ao jogo, diretamente pela nossa
            página dedicada:
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'delete-account' })}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#c9a255]/55 bg-[#c9a255]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f3e4be] uppercase transition-colors hover:bg-[#c9a255] hover:text-[#09080c] cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            Acessar página de Exclusão de Conta
          </button>
        </section>

        <section className="border-t border-[#ebe6dc]/10 pt-8">
          <h2 className="font-display text-xl font-semibold text-[#f3e4be]">
            5. Contato para assuntos de privacidade
          </h2>
          <p className="mt-3">
            Para dúvidas, pedidos de acesso, correção ou exclusão de dados pessoais, entre em
            contato pelo e-mail abaixo:
          </p>
          <a
            href={`mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent('Privacidade — DARKORIA')}`}
            className="mt-3 inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#ebe6dc]/18 bg-[#0d0c12] px-4 py-2.5 text-sm font-medium text-[#e2c583] transition-colors hover:border-[#c9a255]"
          >
            <Mail className="h-4 w-4 shrink-0" />
            {PRIVACY_EMAIL}
          </a>
        </section>
      </div>
    </article>
  );
}

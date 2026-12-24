import { ArrowLeft, LifeBuoy, Mail, ScrollText, Trash2 } from 'lucide-react';
import type { PageView } from '../data/darkoria';

interface LegalPageProps {
  onNavigate: (view: PageView) => void;
}

const CONTACT_EMAIL = 'marleymai76@gmail.com';

function BackButton({ onNavigate }: LegalPageProps) {
  return (
    <button
      type="button"
      onClick={() => onNavigate({ kind: 'home' })}
      className="mb-8 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#c9a255] uppercase hover:text-[#f3e4be] cursor-pointer"
    >
      <ArrowLeft className="h-4 w-4" />
      Voltar ao início
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[#ebe6dc]/10 pt-8 first:border-t-0 first:pt-0">
      <h2 className="font-display text-xl font-semibold text-[#f3e4be]">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export function TermsPage({ onNavigate }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <BackButton onNavigate={onNavigate} />
      <header className="border-b border-[#c9a255]/20 pb-8">
        <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
          <ScrollText className="h-4 w-4" />
          Documento Legal · Última atualização: Dezembro de 2026
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
          Termos de Uso — DARKORIA
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#bdb5a7]">
          Ao jogar DARKORIA ou usar este site, você concorda com estes termos simples. O jogo é
          um projeto independente, em desenvolvimento contínuo, oferecido como está.
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-[#ccc4b6] sm:text-base">
        <Section title="1. O jogo">
          <p>
            DARKORIA é um RPG de fantasia jogável pelo navegador e instalável no celular.
            Recursos, balanceamento, itens e conteúdos podem mudar, ser adicionados ou removidos
            a qualquer momento para melhorar o jogo, sem aviso prévio.
          </p>
        </Section>
        <Section title="2. Sua conta">
          <p>
            Você pode jogar como convidado ou entrar com sua conta Google. Você é responsável por
            manter o acesso à sua conta seguro e por tudo o que acontece nela. Progresso de
            convidado fica salvo apenas no seu aparelho e pode ser perdido ao limpar os dados do
            navegador — vincule uma conta para guardar seu progresso na nuvem.
          </p>
        </Section>
        <Section title="3. Conduta do jogador">
          <p>
            Não é permitido trapacear, explorar falhas para obter vantagem, usar programas que
            joguem por você, assediar outros jogadores ou tentar acessar contas e dados de outras
            pessoas. Contas que quebrarem estas regras podem ser suspensas ou encerradas.
          </p>
        </Section>
        <Section title="4. Itens e moedas do jogo">
          <p>
            Ouro, cristais, itens, heróis e dragões são bens virtuais de uso dentro do jogo: não
            têm valor em dinheiro real, não podem ser vendidos ou transferidos fora do jogo e
            podem ser ajustados por balanceamento. Se compras reais forem oferecidas no futuro,
            elas serão feitas pelas lojas oficiais e descritas antes da compra.
          </p>
        </Section>
        <Section title="5. Disponibilidade">
          <p>
            Fazemos o melhor para manter o jogo no ar, mas não garantimos funcionamento sem
            interrupções. Manutenções, falhas e mudanças podem deixar o jogo indisponível por
            períodos, e progressos podem ser afetados por erros — faremos o possível para
            restaurar o que for perdido por falha nossa.
          </p>
        </Section>
        <Section title="6. Propriedade">
          <p>
            O nome DARKORIA, suas artes, textos, personagens e dragões pertencem ao projeto. Você
            pode compartilhar capturas de tela e vídeos da sua jogatina, sem uso comercial sem
            autorização.
          </p>
        </Section>
        <Section title="7. Privacidade e exclusão">
          <p>
            Como tratamos seus dados está na nossa{' '}
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'privacy' })}
              className="text-[#e2c583] underline hover:text-[#f3e4be] cursor-pointer"
            >
              Política de Privacidade
            </button>
            . Você pode pedir a exclusão da conta e dos dados a qualquer momento pela página de{' '}
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'delete-account' })}
              className="text-[#e2c583] underline hover:text-[#f3e4be] cursor-pointer"
            >
              Exclusão de Conta
            </button>
            .
          </p>
        </Section>
        <Section title="8. Mudanças nestes termos">
          <p>
            Estes termos podem ser atualizados conforme o jogo evolui. A versão vigente é sempre a
            publicada nesta página, com a data de atualização no topo.
          </p>
        </Section>
      </div>
    </article>
  );
}

export function SupportPage({ onNavigate }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <BackButton onNavigate={onNavigate} />
      <header className="border-b border-[#c9a255]/20 pb-8">
        <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
          <LifeBuoy className="h-4 w-4" />
          Ajuda ao jogador
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
          Suporte — DARKORIA
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#bdb5a7]">
          Travou, perdeu progresso ou achou um erro? Veja as respostas rápidas abaixo ou fale com
          a gente pelo e-mail.
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-[#ccc4b6] sm:text-base">
        <Section title="O jogo não abre ou ficou na versão antiga">
          <p>
            Feche e abra o jogo de novo. Se aparecer um aviso de nova versão, toque nele para
            atualizar. No navegador, recarregar a página também resolve a maioria dos casos.
          </p>
        </Section>
        <Section title="Não consigo entrar na minha conta">
          <p>
            Tente entrar com o Google novamente. Se você jogava como convidado, seu progresso fica
            salvo só naquele aparelho e navegador — ele não aparece em outro celular. Para não
            perder o progresso, vincule sua conta Google dentro do jogo.
          </p>
        </Section>
        <Section title="Perdi itens ou progresso">
          <p>
            Mande um e-mail contando o que aconteceu, quando foi e o nome do seu personagem. Não
            conseguimos garantir a restauração em todos os casos, mas vamos verificar.
          </p>
        </Section>
        <Section title="Quero excluir minha conta">
          <p>Você pode solicitar a exclusão permanente da conta e dos dados nesta página:</p>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'delete-account' })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#c9a255]/55 bg-[#c9a255]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f3e4be] uppercase transition-colors hover:bg-[#c9a255] hover:text-[#09080c] cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            Excluir Conta
          </button>
        </Section>
        <Section title="Fale com o suporte">
          <p>
            O canal oficial de suporte é o e-mail abaixo. Conte o problema com o máximo de
            detalhes: aparelho, navegador, o que você fez e o que aconteceu. Respondemos assim
            que possível — o DARKORIA é um projeto independente, então pode levar alguns dias.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Suporte — DARKORIA')}`}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#ebe6dc]/18 bg-[#0d0c12] px-4 py-2.5 text-sm font-medium text-[#e2c583] transition-colors hover:border-[#c9a255]"
          >
            <Mail className="h-4 w-4 shrink-0" />
            {CONTACT_EMAIL}
          </a>
        </Section>
      </div>
    </article>
  );
}

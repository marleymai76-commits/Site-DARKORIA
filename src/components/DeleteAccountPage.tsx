import { AlertTriangle, ArrowLeft, CheckCircle2, Mail, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import type { PageView } from '../data/darkoria';

interface DeleteAccountPageProps {
  onNavigate: (view: PageView) => void;
}

const PRIVACY_EMAIL = 'marleymai76@gmail.com';

interface DeletionReceipt {
  protocol: string;
  email: string;
  reason: string;
  submittedAt: string;
}

export function DeleteAccountPage({ onNavigate }: DeleteAccountPageProps) {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<DeletionReceipt | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setError('Informe um endereço de e-mail válido vinculado à sua conta.');
      return;
    }

    setError('');
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
    const now = new Date();
    setReceipt({
      protocol: `DK-DEL-${now.getFullYear()}-${code}`,
      email: trimmed,
      reason: reason.trim(),
      submittedAt: now.toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    });
  };

  const mailtoHref = receipt
    ? `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(
        `Solicitação de Exclusão de Conta (${receipt.protocol})`,
      )}&body=${encodeURIComponent(
        `Protocolo: ${receipt.protocol}\nE-mail da conta: ${receipt.email}\nData: ${receipt.submittedAt}\nMotivo: ${
          receipt.reason || 'Não informado'
        }\n\nSolicito a exclusão permanente da minha conta e dos dados vinculados ao DARKORIA.`,
      )}`
    : '';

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
          Solicitação de Privacidade · Acesso Público
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
          Exclusão de Conta e Dados — DARKORIA
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#bdb5a7]">
          Use esta página para solicitar a remoção permanente da sua conta e de todos os dados
          associados a ela no DARKORIA. Não é necessário estar conectado para registrar o pedido.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Explanation Column */}
        <div className="space-y-6 text-sm leading-relaxed text-[#ccc4b6] lg:col-span-5">
          <div className="rounded-sm border border-[#ebe6dc]/12 bg-[#0d0c12] p-5">
            <h2 className="font-display text-base font-semibold text-[#f3e4be]">
              Como funciona o processo
            </h2>
            <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#bfb7a8] list-decimal pl-4">
              <li>Preencha o e-mail vinculado à sua conta no formulário ao lado.</li>
              <li>Registre o pedido e envie o protocolo gerado para confirmação de titularidade.</li>
              <li>Após a validação, a exclusão definitiva é concluída em até 30 dias.</li>
            </ol>
          </div>

          <div className="rounded-sm border border-[#c43e2b]/35 bg-[#160d0e] p-5">
            <div className="flex items-center gap-2 text-[#e07a6c]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <h2 className="font-display text-sm font-semibold">
                O que acontece após a exclusão
              </h2>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#d3b8b4]">
              <li>• O acesso à conta é encerrado permanentemente.</li>
              <li>• Todo o progresso de jogo, personagens e dados vinculados são apagados.</li>
              <li>• Esta ação não pode ser desfeita após a confirmação final.</li>
            </ul>
          </div>

          <p className="text-xs text-[#9c9487]">
            Consulte também a nossa{' '}
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'privacy' })}
              className="text-[#e2c583] underline hover:text-[#f5efe4] cursor-pointer"
            >
              Política de Privacidade
            </button>
            .
          </p>
        </div>

        {/* Form / Receipt Column */}
        <div className="lg:col-span-7">
          {!receipt ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#c9a255]/25 bg-[#0d0c12] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-semibold text-[#f5efe4]">
                Solicitar exclusão permanente
              </h2>
              <p className="mt-2 text-xs text-[#a9a194]">
                Informe os dados abaixo para gerar seu protocolo de solicitação.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="delete-account-email"
                    className="block text-xs font-semibold tracking-[0.1em] text-[#e2c583] uppercase"
                  >
                    E-mail da conta *
                  </label>
                  <input
                    id="delete-account-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="voce@exemplo.com"
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-[#ebe6dc]/20 bg-[#07060a] px-4 py-2.5 text-sm text-[#f5efe4] placeholder-[#6e675d] focus:border-[#c9a255] focus:outline-none focus:ring-1 focus:ring-[#c9a255]"
                  />
                  {error && (
                    <p className="mt-2 text-xs font-medium text-[#e07a6c]" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delete-account-reason"
                    className="block text-xs font-semibold tracking-[0.1em] text-[#e2c583] uppercase"
                  >
                    Motivo (opcional)
                  </label>
                  <textarea
                    id="delete-account-reason"
                    rows={4}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Se desejar, conte brevemente o motivo da solicitação."
                    className="mt-2 w-full rounded-sm border border-[#ebe6dc]/20 bg-[#07060a] px-4 py-3 text-sm text-[#f5efe4] placeholder-[#6e675d] focus:border-[#c9a255] focus:outline-none focus:ring-1 focus:ring-[#c9a255]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#e2c583] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  Gerar solicitação de exclusão
                </button>
              </div>
            </form>
          ) : (
            <div className="rounded-sm border border-[#4d9b6f]/50 bg-[#0d1210] p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#4d9b6f]" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#f5efe4]">
                    Solicitação registrada
                  </h2>
                  <p className="mt-1 text-sm text-[#c4d3cb]">
                    Seu pedido foi preparado com o protocolo abaixo. Para concluir a verificação
                    de titularidade, envie a confirmação pelo seu e-mail.
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-y border-[#ebe6dc]/10 py-5 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#9cb0a5]">Protocolo</dt>
                  <dd className="font-mono font-semibold text-[#f3e4be] tabular-nums">
                    {receipt.protocol}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#9cb0a5]">E-mail da conta</dt>
                  <dd className="font-medium text-[#f5efe4]">{receipt.email}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#9cb0a5]">Data/hora</dt>
                  <dd className="text-[#d4cdc0]">{receipt.submittedAt}</dd>
                </div>
                {receipt.reason && (
                  <div>
                    <dt className="text-[#9cb0a5]">Motivo informado</dt>
                    <dd className="mt-1 text-[#d4cdc0]">{receipt.reason}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#e2c583]"
                >
                  <Mail className="h-4 w-4" />
                  Enviar confirmação por e-mail
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setEmail('');
                    setReason('');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#ebe6dc]/20 px-4 py-2.5 text-xs font-medium text-[#ebe6dc] hover:border-[#c9a255] cursor-pointer"
                >
                  Nova solicitação
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

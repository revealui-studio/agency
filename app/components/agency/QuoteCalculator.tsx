import { LinkButton } from '@revealui/presentation';
import { useState } from 'react';
import {
  ADAPTER_CALCULATOR_HELP,
  ADAPTER_EXTRA_OPTIONS,
  adapterExtraLabel,
  buildQuote,
  CALCULATOR_DOMAIN_ADD_ON,
  CARE_ADAPTER_CALCULATOR_HELP,
  CONSULTATION_HOUR_OPTIONS,
  consultationHourLabel,
  DEFAULT_CONSULTATION_HOURS,
  DEFAULT_HOSTER,
  DEFAULT_OUTCOME,
  DEFAULT_PLACES,
  HOSTER_OPTIONS,
  type Hoster,
  OUTCOME_OPTIONS,
  type Outcome,
  PLACES_OPTIONS,
  type Places,
  QUOTE_CALCULATOR_FOOTER_NOTE,
  QUOTE_CALCULATOR_HEADING,
  QUOTE_CALCULATOR_LEAD,
  QUOTE_CALCULATOR_LEAD_LINK,
  QUOTE_INTRO_LINE,
  QUOTE_OWNERSHIP,
} from '@/lib/quote';
import { CONSULTATION_BOOK_PATH } from '@/lib/site';

function ChoiceGroup<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-base font-semibold text-foreground">{legend}</legend>
      <div className="mt-4 space-y-3">
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={id}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-border px-4 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="mt-1 size-4 accent-primary"
              />
              <span className="text-sm font-medium text-foreground">{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function QuoteCalculator() {
  const [hoster, setHoster] = useState<Hoster>(DEFAULT_HOSTER);
  const [outcome, setOutcome] = useState<Outcome>(DEFAULT_OUTCOME);
  const [places, setPlaces] = useState<Places>(DEFAULT_PLACES);
  const [consultationHours, setConsultationHours] = useState<number>(DEFAULT_CONSULTATION_HOURS);
  const [stageB, setStageB] = useState(false);
  const [adapterExtras, setAdapterExtras] = useState(0);

  const quote = buildQuote({
    hoster,
    outcome,
    places,
    consultationHours,
    stageB,
    adapterExtras,
  });

  return (
    <section id="calculator" className="scroll-mt-20 bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Quote</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {QUOTE_CALCULATOR_HEADING}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            {QUOTE_CALCULATOR_LEAD}{' '}
            <a
              href={QUOTE_CALCULATOR_LEAD_LINK.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground hover:underline"
            >
              {QUOTE_CALCULATOR_LEAD_LINK.label}
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <ChoiceGroup
              legend="Who will implement it?"
              name="hoster"
              value={hoster}
              options={HOSTER_OPTIONS}
              onChange={setHoster}
            />
            {hoster === 'studio' ? (
              <>
                <ChoiceGroup
                  legend="What do you need to achieve?"
                  name="outcome"
                  value={outcome}
                  options={OUTCOME_OPTIONS}
                  onChange={setOutcome}
                />
                <ChoiceGroup
                  legend="How many sites?"
                  name="places"
                  value={places}
                  options={PLACES_OPTIONS}
                  onChange={setPlaces}
                />
                {places === 'one' && outcome === 'consultation' ? (
                  <div>
                    <label
                      htmlFor="consultation-hours"
                      className="text-base font-semibold text-foreground"
                    >
                      Consultation hours
                    </label>
                    <select
                      id="consultation-hours"
                      value={consultationHours}
                      onChange={(event) => setConsultationHours(Number(event.target.value))}
                      className="mt-4 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
                    >
                      {CONSULTATION_HOUR_OPTIONS.map((count) => (
                        <option key={count} value={count}>
                          {consultationHourLabel(count)}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                {outcome !== 'consultation' ? (
                  <div>
                    <label
                      htmlFor="adapter-extras"
                      className="text-base font-semibold text-foreground"
                    >
                      {outcome === 'care' ? 'Adapters' : 'Extra Adapters'}
                    </label>
                    <select
                      id="adapter-extras"
                      value={adapterExtras}
                      onChange={(event) => setAdapterExtras(Number(event.target.value))}
                      className="mt-4 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
                    >
                      {ADAPTER_EXTRA_OPTIONS.map((count) => (
                        <option key={count} value={count}>
                          {adapterExtraLabel(count)}
                        </option>
                      ))}
                    </select>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {outcome === 'care' ? CARE_ADAPTER_CALCULATOR_HELP : ADAPTER_CALCULATOR_HELP}
                    </p>
                  </div>
                ) : null}
                {outcome === 'plan' || outcome === 'launch' ? (
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border px-4 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input
                      type="checkbox"
                      checked={stageB}
                      onChange={(event) => setStageB(event.target.checked)}
                      className="mt-1 size-4 accent-primary"
                    />
                    <span className="text-sm font-medium text-foreground">
                      {CALCULATOR_DOMAIN_ADD_ON}
                    </span>
                  </label>
                ) : null}
              </>
            ) : null}
          </div>

          <aside
            className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            aria-live="polite"
          >
            {quote.stopQuoting ? null : (
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Quote</p>
            )}
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
              {quote.heading}
            </h3>
            {quote.body ? <p className="mt-3 text-sm text-muted-foreground">{quote.body}</p> : null}

            {quote.lines.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {quote.lines.map((line) => (
                  <li
                    key={line.id}
                    className={
                      line.highlighted
                        ? 'rounded-xl border border-primary bg-primary/5 p-4'
                        : 'rounded-xl border border-border p-4'
                    }
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-foreground">{line.title}</p>
                      <p className="text-lg font-bold tracking-tight text-foreground">
                        {line.price}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{line.detail}</p>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-6 space-y-2 text-sm text-foreground">
              {QUOTE_OWNERSHIP.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{QUOTE_INTRO_LINE}</p>
            <div className="mt-8 flex flex-col gap-3">
              {quote.productHandoffUrl ? (
                <LinkButton
                  href={quote.productHandoffUrl}
                  external
                  className="w-full justify-center"
                >
                  Compare product licenses
                </LinkButton>
              ) : null}
              {quote.stopQuoting || outcome !== 'consultation' ? null : (
                <LinkButton
                  href={`${CONSULTATION_BOOK_PATH}?hours=${consultationHours}&stage_b=${stageB ? 'true' : 'false'}`}
                  className="w-full justify-center"
                >
                  Book a Consultation
                </LinkButton>
              )}
              {quote.kind === 'self-host' ||
              (!quote.stopQuoting && outcome === 'consultation') ? null : (
                <LinkButton href={CONSULTATION_BOOK_PATH} className="w-full justify-center">
                  Book a Consultation
                </LinkButton>
              )}
            </div>
          </aside>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{QUOTE_CALCULATOR_FOOTER_NOTE}</p>
      </div>
    </section>
  );
}

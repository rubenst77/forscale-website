import type { Dictionary } from "@/content/locales";

const ASSISTANTS = [
  { name: "ChatGPT", href: "https://chatgpt.com/", extra: "&hints=search" },
  { name: "Claude", href: "https://claude.ai/new", extra: "" },
  { name: "Perplexity", href: "https://www.perplexity.ai/search", extra: "" },
  { name: "Gemini", href: "https://gemini.google.com/app", extra: "" },
  { name: "Grok", href: "https://grok.com/", extra: "" },
];

function ChatGptIcon() {
  return (
    <svg viewBox="284 284 1838 1838" fill="currentColor" aria-hidden="true" className="h-5 w-5">
      <path
        id="askai-oa"
        d="M1107.3 299.1c-197.999 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
      />
      <use href="#askai-oa" transform="rotate(60 1203 1203)" />
      <use href="#askai-oa" transform="rotate(120 1203 1203)" />
      <use href="#askai-oa" transform="rotate(180 1203 1203)" />
      <use href="#askai-oa" transform="rotate(240 1203 1203)" />
      <use href="#askai-oa" transform="rotate(300 1203 1203)" />
    </svg>
  );
}

const ICONS: Record<string, { viewBox: string; d: string } | "chatgpt"> = {
  ChatGPT: "chatgpt",
  Claude: {
    viewBox: "0 0 24 24",
    d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z",
  },
  Perplexity: {
    viewBox: "0 0 24 24",
    d: "M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z",
  },
  Gemini: {
    viewBox: "0 0 24 24",
    d: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81",
  },
  Grok: {
    viewBox: "0 0 24 24",
    d: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 0 0-1.829-1A8.975 8.975 0 0 0 5.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815",
  },
};

export function AskAi({ t }: { t: Dictionary["footer"] }) {
  return (
    <div className="flex items-center gap-3 py-[5px]">
      {ASSISTANTS.map((item) => {
        const icon = ICONS[item.name];
        return (
          <div key={item.name} className="group relative">
            <a
              href={`${item.href}?q=${encodeURIComponent(t.questions[0])}${item.extra}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.askOneLabel.replace("{name}", item.name)}
              className="grid h-12 w-12 cursor-pointer place-items-center rounded-lg border border-white/15 text-background-primary transition-colors duration-300 group-hover:border-brand group-hover:text-brand group-focus-within:border-brand group-focus-within:text-brand"
            >
              {icon === "chatgpt" ? (
                <ChatGptIcon />
              ) : icon ? (
                <svg viewBox={icon.viewBox} fill="currentColor" aria-hidden="true" className="h-5 w-5">
                  <path d={icon.d} />
                </svg>
              ) : null}
            </a>
            <div className="pointer-events-none absolute bottom-full left-0 z-10 w-72 max-w-[calc(100vw-2.5rem)] translate-y-1 pb-2 opacity-0 transition-[opacity,transform] duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-xl bg-brand p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
                <p className="px-3 pt-2 pb-4 font-caption text-[10px] uppercase tracking-wider text-brand-contrast">
                  {t.askOne.replace("{name}", item.name)}
                </p>
                <div className="flex flex-col">
                  {t.questions.map((question) => (
                    <a
                      key={question}
                      href={`${item.href}?q=${encodeURIComponent(question)}${item.extra}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg px-3 py-2 text-left text-sm leading-snug text-brand-contrast/80 transition-colors hover:bg-black/5 hover:text-brand-contrast"
                    >
                      {question}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

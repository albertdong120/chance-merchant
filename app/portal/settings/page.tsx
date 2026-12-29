import { keyStatus } from "@/lib/keys";
import KeyForm from "./KeyForm";

export default function Settings() {
  return (
    <>
      <section className="card">
        <h2>
          API keys <small>one is enough, both is better</small>
        </h2>
        <p>
          The committee runs on your own keys, and the providers bill you directly. With both, every part of your file gets two independent reads.
          With one, it gets one.
        </p>
        <KeyForm
          name="anthropic"
          label="Anthropic"
          powers="Reader 1 and the chair"
          placeholder="sk-ant-…"
          href="https://console.anthropic.com/settings/keys"
          status={keyStatus("anthropic")}
        />
        <KeyForm
          name="openai"
          label="OpenAI"
          powers="Reader 2, reading transcripts, and autofill"
          placeholder="sk-…"
          href="https://platform.openai.com/api-keys"
          status={keyStatus("openai")}
        />
        <p className="muted small">
          A key saved here is stored unencrypted on this computer, in <code>data/settings.json</code>, and is only sent to the company it belongs to. You can put keys
          in a <code>.env</code> file instead.
        </p>
      </section>

      <section className="card">
        <h2>Your data</h2>
        <p>
          Drafts, runs and reports are files in the <code>data</code> folder on this computer. Reading an application sends it to the companies whose
          keys you add. To erase everything, stop the app and delete that folder.
        </p>
      </section>
    </>
  );
}

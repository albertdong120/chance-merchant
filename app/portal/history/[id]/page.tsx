import EvaluationView from "./EvaluationView";

export default async function EvaluationPage({ params }: PageProps<"/portal/history/[id]">) {
  const { id } = await params;
  return <EvaluationView id={id} />;
}

export function messageReply(text: string | undefined): string {
  const trimmed = text?.trim() ?? "";
  return trimmed === "" ? "Recibí un mensaje vacío." : `Dijiste: ${trimmed}`;
}

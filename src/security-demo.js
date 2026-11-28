// Amostra temporária e não importada para demonstrar o bloqueio do SAST.
export function demonstrateUnsafeCode(source) {
  return new Function(source)
}

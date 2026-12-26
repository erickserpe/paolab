import React, { createContext, useContext, useMemo, useState } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { criarTema, Tema } from './tokens';

export type PreferenciaTema = 'sistema' | 'claro' | 'escuro';

type ContextoTema = {
  tema: Tema;
  preferencia: PreferenciaTema;
  setPreferencia: (p: PreferenciaTema) => void;
};

const TemaContext = createContext<ContextoTema | null>(null);

// Fornece o tema para o app inteiro. Por padrão segue o tema do sistema (claro/escuro);
// a preferência poderá ser trocada pela tela de Configurações.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const sistema = useColorScheme();
  const [preferencia, setPreferencia] = useState<PreferenciaTema>('sistema');

  const esquema = preferencia === 'sistema' ? (sistema === 'dark' ? 'escuro' : 'claro') : preferencia;
  const valor = useMemo(() => ({ tema: criarTema(esquema), preferencia, setPreferencia }), [esquema, preferencia]);

  return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>;
}

export function useTema(): Tema {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error('useTema precisa estar dentro de <ThemeProvider>');
  return ctx.tema;
}

export function usePreferenciaTema() {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error('usePreferenciaTema precisa estar dentro de <ThemeProvider>');
  return { preferencia: ctx.preferencia, setPreferencia: ctx.setPreferencia };
}

// Cria um hook de estilos que se refaz quando o tema muda:
//   const useEstilos = criarEstilos((t) => ({ caixa: { backgroundColor: t.cores.fundo } }));
//   const estilos = useEstilos();
export function criarEstilos<T extends StyleSheet.NamedStyles<T>>(fabrica: (t: Tema) => T) {
  return function useEstilos(): T {
    const tema = useTema();
    return useMemo(() => StyleSheet.create(fabrica(tema)), [tema]);
  };
}

import React from 'react';
import { Pressable, ScrollView, Text } from 'react-native';
import { criarEstilos } from '../src/theme';

export type OpcaoChip<T> = { valor: T; rotulo: string };

type ChipSelectProps<T> = {
  opcoes: OpcaoChip<T>[];
  selecionado: T | null;
  onSelecionar: (valor: T) => void;
};

// Linha rolável de "chips" para escolher uma opção (categoria do pão, farinha base...).
// É genérico: funciona com valores de qualquer tipo (texto, número).
export function ChipSelect<T>({ opcoes, selecionado, onSelecionar }: ChipSelectProps<T>) {
  const styles = useStyles();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.linha}>
      {opcoes.map((opcao) => {
        const ativo = opcao.valor === selecionado;
        return (
          <Pressable
            key={String(opcao.valor)}
            onPress={() => onSelecionar(opcao.valor)}
            style={[styles.chip, ativo && styles.chipAtivo]}
          >
            <Text style={[styles.texto, ativo && styles.textoAtivo]}>{ativo ? `✓ ${opcao.rotulo}` : opcao.rotulo}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const useStyles = criarEstilos((t) => ({
  linha: { gap: 8, paddingVertical: 4 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: t.cores.borda,
    backgroundColor: t.cores.superficie,
  },
  chipAtivo: { backgroundColor: t.cores.primaria, borderColor: t.cores.primaria },
  texto: { color: t.cores.texto, fontSize: 14 },
  textoAtivo: { color: t.cores.textoSobrePrimaria, fontWeight: 'bold' },
}));

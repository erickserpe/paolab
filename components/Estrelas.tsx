import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { criarEstilos, useTema } from '../src/theme';

type EstrelasProps = {
  nota: number;
  total?: number;
  tamanho?: number;
  onChange?: (nota: number) => void;
};

// Exibe a nota como estrelas preenchidas/vazias (ex.: 4 de 5).
// Com `onChange`, vira um campo: tocar na estrela N define a nota N.
export function Estrelas({ nota, total = 5, tamanho = 16, onChange }: EstrelasProps) {
  const t = useTema();
  const styles = useStyles();
  return (
    <View style={styles.linha}>
      {Array.from({ length: total }, (_, i) => {
        const estrela = (
          <Ionicons key={i} name={i < nota ? 'star' : 'star-outline'} size={tamanho} color={t.cores.estrela} />
        );
        if (!onChange) return estrela;
        return (
          <Pressable key={i} onPress={() => onChange(i + 1)} hitSlop={6} accessibilityLabel={`Nota ${i + 1}`}>
            {estrela}
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  linha: { flexDirection: 'row', gap: 2 },
}));

import React from 'react';
import { Text, View } from 'react-native';
import { criarEstilos } from '../src/theme';

type StatCardProps = {
  valor: string | number;
  rotulo: string;
};

// Cartão simples de métrica (valor grande + legenda). Reutilizado no Painel e nos Detalhes.
export function StatCard({ valor, rotulo }: StatCardProps) {
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <Text style={styles.valor}>{valor}</Text>
      <Text style={styles.rotulo}>{rotulo}</Text>
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  card: {
    flex: 1,
    backgroundColor: t.cores.superficie,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: t.cores.borda,
    alignItems: 'center',
  },
  valor: { fontSize: 24, fontFamily: t.fontes.monoForte, color: t.cores.primaria },
  rotulo: { fontSize: 12, color: t.cores.textoSuave, marginTop: 4, textAlign: 'center' },
}));

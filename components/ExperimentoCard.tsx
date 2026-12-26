import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Experimento } from '../src/types/bread';
import { criarEstilos, useTema } from '../src/theme';

type ExperimentoCardProps = {
  experimento: Experimento;
  onPress: () => void;
  onToggleFavorito?: () => void;
};

// Cartão de uma fornada na lista. Toque abre os detalhes; a estrela só alterna favorito se
// `onToggleFavorito` for informado (no Painel ela é apenas informativa).
export function ExperimentoCard({ experimento, onPress, onToggleFavorito }: ExperimentoCardProps) {
  const t = useTema();
  const styles = useStyles();
  const estrela = <Ionicons name={experimento.favorito ? 'star' : 'star-outline'} size={22} color={t.cores.estrela} />;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressionado]}>
      <View style={styles.header}>
        <Text style={styles.categoria}>{experimento.categoria}</Text>
        {onToggleFavorito ? (
          <Pressable onPress={onToggleFavorito} hitSlop={10}>
            {estrela}
          </Pressable>
        ) : (
          experimento.favorito && estrela
        )}
      </View>
      <Text style={styles.titulo}>{experimento.nome}</Text>
      <Text style={styles.detalhes}>
        Hidratação: {experimento.hidratacao_pct}% | Fermentação: {experimento.fermentacao_horas}h
      </Text>
      <Text style={styles.nota}>Nota: {experimento.avaliacao.geral} ★</Text>
    </Pressable>
  );
}

const useStyles = criarEstilos((t) => ({
  card: {
    backgroundColor: t.cores.superficie,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: t.cores.borda,
  },
  pressionado: { opacity: 0.7 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  categoria: { fontSize: 12, fontWeight: 'bold', color: t.cores.textoSuave, textTransform: 'uppercase' },
  titulo: { fontSize: 20, fontFamily: t.fontes.titulo, color: t.cores.texto, marginVertical: 4 },
  detalhes: { fontSize: 13, fontFamily: t.fontes.mono, color: t.cores.texto },
  nota: { fontSize: 14, fontWeight: 'bold', color: t.cores.estrela, marginTop: 6 },
}));

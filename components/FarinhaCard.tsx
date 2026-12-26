import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Farinha } from '../src/types/dominio';
import { criarEstilos, useTema } from '../src/theme';

type FarinhaCardProps = {
  farinha: Farinha;
  totalFornadas?: number;
  onPress: () => void;
  onExcluir?: () => void;
};

// Cartão de uma farinha na despensa: nome, marca, % de proteína e quantas fornadas a usam.
export function FarinhaCard({ farinha, totalFornadas, onPress, onExcluir }: FarinhaCardProps) {
  const t = useTema();
  const styles = useStyles();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressionado]}>
      <View style={styles.topo}>
        <Text style={styles.marca}>{farinha.marca}</Text>
        {onExcluir ? (
          <Pressable onPress={onExcluir} hitSlop={10} accessibilityLabel={`Excluir ${farinha.nome}`}>
            <Ionicons name="trash-outline" size={20} color={t.cores.perigo} />
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.nome}>{farinha.nome}</Text>
      <View style={styles.linha}>
        <View style={styles.selo}>
          <Text style={styles.seloTexto}>{farinha.proteinaPct}% proteína</Text>
        </View>
        {totalFornadas !== undefined ? (
          <Text style={styles.uso}>
            {totalFornadas === 1 ? 'Presente em 1 fornada' : `Presente em ${totalFornadas} fornadas`}
          </Text>
        ) : null}
      </View>
      {farinha.observacoes ? <Text style={styles.obs}>{farinha.observacoes}</Text> : null}
    </Pressable>
  );
}

const useStyles = criarEstilos((t) => ({
  card: {
    backgroundColor: t.cores.superficie,
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: t.cores.borda,
  },
  pressionado: { opacity: 0.7 },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  marca: { fontSize: 12, color: t.cores.textoSuave, textTransform: 'uppercase', fontWeight: 'bold' },
  nome: { fontSize: 20, fontFamily: t.fontes.titulo, color: t.cores.texto, marginVertical: 6 },
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selo: { backgroundColor: t.cores.climaSuave, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  seloTexto: { color: t.cores.clima, fontFamily: t.fontes.monoForte, fontSize: 13 },
  uso: { color: t.cores.textoSuave, fontSize: 13 },
  obs: { color: t.cores.texto, fontSize: 14, marginTop: 8 },
}));

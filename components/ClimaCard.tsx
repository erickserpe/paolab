import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ClimaData } from '../src/types/bread';
import { criarEstilos, useTema } from '../src/theme';

type ClimaCardProps = {
  titulo?: string;
  clima: ClimaData | null;
};

// Mostra temperatura e umidade; exibe um aviso quando o clima não está disponível.
export function ClimaCard({ titulo = 'Ambiente Atual', clima }: ClimaCardProps) {
  const t = useTema();
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="partly-sunny-outline" size={20} color={t.cores.textoSobreClima} />
        <Text style={styles.titulo}>{titulo}</Text>
      </View>

      {clima ? (
        <View style={styles.conteudo}>
          <Text style={styles.temperatura}>{clima.temperatura}°C</Text>
          <Text style={styles.umidade}>Umidade: {clima.umidade}%</Text>
        </View>
      ) : (
        <Text style={styles.indisponivel}>Dados climáticos indisponíveis</Text>
      )}
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  card: { backgroundColor: t.cores.clima, borderRadius: 12, padding: 16, marginBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  titulo: { color: t.cores.textoSobreClima, fontWeight: 'bold', fontSize: 16 },
  conteudo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  temperatura: { color: t.cores.textoSobreClima, fontSize: 32, fontFamily: t.fontes.monoForte },
  umidade: { color: t.cores.textoSobreClima, opacity: 0.85, fontSize: 14, fontFamily: t.fontes.mono },
  indisponivel: { color: t.cores.textoSobreClima, opacity: 0.85, fontStyle: 'italic' },
}));

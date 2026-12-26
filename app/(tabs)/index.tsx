import React, { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { fetchClimaAtual } from '../../src/services/weather';
import { listarFornadas } from '../../src/db/repos/fornadas';
import { Clima, Fornada } from '../../src/types/dominio';
import { ClimaCard } from '../../components/ClimaCard';
import { StatCard } from '../../components/StatCard';
import { FornadaCard } from '../../components/FornadaCard';
import { BotaoPrimario } from '../../components/BotaoPrimario';
import { criarEstilos } from '../../src/theme';

// Tela 1 — Painel: clima da bancada, estatísticas e as fornadas mais recentes.
export default function PainelScreen() {
  const styles = useStyles();
  const [clima, setClima] = useState<Clima | null>(null);
  const [fornadas, setFornadas] = useState<Fornada[]>([]);
  const [atualizando, setAtualizando] = useState(false);

  const carregarDados = async () => {
    setAtualizando(true);
    const [climaData, fornadasData] = await Promise.all([fetchClimaAtual(), listarFornadas()]);
    setClima(climaData);
    setFornadas(fornadasData);
    setAtualizando(false);
  };

  // Recarrega sempre que a aba ganha foco (ex.: depois de registrar uma nova fornada)
  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, []),
  );

  const total = fornadas.length;
  const notaMedia = total > 0 ? (fornadas.reduce((soma, e) => soma + e.avaliacao.geral, 0) / total).toFixed(1) : '0.0';

  // Favorito mais bem avaliado (empate: o mais recente, que já vem primeiro na lista)
  const destaque = fornadas
    .filter((e) => e.favorito)
    .reduce<Fornada | null>((melhor, e) => (!melhor || e.avaliacao.geral > melhor.avaliacao.geral ? e : melhor), null);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={atualizando} onRefresh={carregarDados} />}
    >
      <ClimaCard clima={clima} />

      <Text style={styles.secao}>Estatísticas do Laboratório</Text>
      <View style={styles.linha}>
        <StatCard valor={total} rotulo="Fornadas" />
        <StatCard valor={`${notaMedia} ★`} rotulo="Média Geral" />
      </View>

      {destaque ? (
        <>
          <Text style={styles.secao}>Fornada em Destaque</Text>
          <FornadaCard fornada={destaque} onPress={() => router.push(`/fornada/${destaque.id}`)} />
        </>
      ) : null}

      <Text style={styles.secao}>Fornadas Recentes</Text>
      {fornadas.slice(0, 3).map((exp) => (
        <FornadaCard key={exp.id} fornada={exp} onPress={() => router.push(`/fornada/${exp.id}`)} />
      ))}

      <View style={styles.acao}>
        <BotaoPrimario titulo="Registrar Nova Fornada" onPress={() => router.navigate('/novo')} />
        <BotaoPrimario titulo="Despensa de Farinhas" variante="secundario" onPress={() => router.push('/farinhas')} />
      </View>
    </ScrollView>
  );
}

const useStyles = criarEstilos((t) => ({
  container: { flex: 1, backgroundColor: t.cores.fundo, padding: 16 },
  secao: { fontSize: 22, fontFamily: t.fontes.titulo, color: t.cores.texto, marginBottom: 12, marginTop: 8 },
  linha: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  acao: { marginTop: 8, marginBottom: 40, gap: 10 },
}));

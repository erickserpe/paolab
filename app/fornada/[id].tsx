import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Fornada } from '../../src/types/dominio';
import { excluirFornada, obterFornada } from '../../src/db/repos/fornadas';
import { ClimaCard } from '../../components/ClimaCard';
import { StatCard } from '../../components/StatCard';
import { Estrelas } from '../../components/Estrelas';
import { BotaoPrimario } from '../../components/BotaoPrimario';
import { ConfirmarModal } from '../../components/ConfirmarModal';
import { criarEstilos, useTema } from '../../src/theme';

// Tela de detalhes — rota dinâmica /fornada/[id], aberta a partir das listas.
export default function FichaFornadaScreen() {
  const t = useTema();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [fornada, setFornada] = useState<Fornada | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [confirmarExclusao, setConfirmarExclusao] = useState(false);

  // Recarrega ao voltar da tela de edição
  useFocusEffect(
    useCallback(() => {
      const carregar = async () => {
        const exp = await obterFornada(id);
        setFornada(exp);
        setCarregando(false);
      };
      carregar();
    }, [id]),
  );

  const excluir = async () => {
    setConfirmarExclusao(false);
    await excluirFornada(id);
    router.back();
  };

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={t.cores.primaria} size="large" />
      </View>
    );
  }

  if (!fornada) {
    return (
      <View style={styles.centro}>
        <Text style={styles.vazio}>Fornada não encontrada.</Text>
      </View>
    );
  }

  const { avaliacao, farinha } = fornada;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.categoria}>
        {fornada.favorito ? '★ Favorito · ' : ''}
        {fornada.categoria}
      </Text>
      <Text style={styles.titulo}>{fornada.nome}</Text>
      <Text style={styles.subtitulo}>
        {fornada.data} ·{' '}
        {farinha ? `${farinha.nome} ${farinha.marca} (${farinha.proteinaPct}% prot.)` : 'Farinha não informada'}
      </Text>

      <View style={styles.linha}>
        <StatCard valor={`${fornada.hidratacaoPct}%`} rotulo="Hidratação" />
        <StatCard valor={`${fornada.fermentacaoHoras}h`} rotulo="Fermentação" />
      </View>
      <View style={styles.linha}>
        <StatCard valor={`${fornada.farinhaG}g`} rotulo="Farinha" />
        <StatCard valor={`${fornada.levainPct}%`} rotulo="Levain" />
      </View>

      <ClimaCard titulo="Clima da Bancada" clima={fornada.clima ?? null} />

      <Text style={styles.secao}>Avaliação Sensorial</Text>
      <View style={styles.avaliacao}>
        <LinhaNota rotulo="Geral" nota={avaliacao.geral} />
        <LinhaNota rotulo="Miolo" nota={avaliacao.miolo} />
        <LinhaNota rotulo="Crosta" nota={avaliacao.crosta} />
      </View>

      {fornada.observacoes ? (
        <>
          <Text style={styles.secao}>Notas de Bancada</Text>
          <Text style={styles.observacoes}>{fornada.observacoes}</Text>
        </>
      ) : null}

      <View style={styles.acoes}>
        <BotaoPrimario
          titulo="Editar Registro"
          variante="secundario"
          onPress={() => router.push(`/fornada/editar/${fornada.id}`)}
        />
        <BotaoPrimario titulo="Excluir Fornada" variante="perigo" onPress={() => setConfirmarExclusao(true)} />
      </View>

      <ConfirmarModal
        visivel={confirmarExclusao}
        titulo={`Excluir "${fornada.nome}"?`}
        mensagem="O registro de hidratação, fermentação, clima e avaliação sensorial será apagado do diário. Essa ação não pode ser desfeita."
        textoConfirmar="Excluir Fornada"
        textoCancelar="Cancelar e Manter Fornada"
        onConfirmar={excluir}
        onCancelar={() => setConfirmarExclusao(false)}
      />
    </ScrollView>
  );
}

function LinhaNota({ rotulo, nota }: { rotulo: string; nota: number }) {
  const styles = useStyles();
  return (
    <View style={styles.linhaNota}>
      <Text style={styles.rotuloNota}>{rotulo}</Text>
      <Estrelas nota={nota} />
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  container: { flex: 1, backgroundColor: t.cores.fundo, padding: 16 },
  centro: { flex: 1, backgroundColor: t.cores.fundo, justifyContent: 'center', alignItems: 'center' },
  vazio: { color: t.cores.textoSuave, fontSize: 16 },
  categoria: { fontSize: 12, fontWeight: 'bold', color: t.cores.textoSuave, textTransform: 'uppercase' },
  titulo: { fontSize: 30, fontFamily: t.fontes.tituloForte, color: t.cores.texto, marginVertical: 4 },
  subtitulo: { fontSize: 14, color: t.cores.textoSuave, marginBottom: 16 },
  linha: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  secao: { fontSize: 22, fontFamily: t.fontes.titulo, color: t.cores.texto, marginBottom: 12, marginTop: 8 },
  avaliacao: {
    backgroundColor: t.cores.superficie,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: t.cores.borda,
    padding: 16,
    gap: 10,
    marginBottom: 12,
  },
  linhaNota: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rotuloNota: { fontSize: 15, color: t.cores.texto, fontWeight: '600' },
  observacoes: { fontSize: 15, color: t.cores.texto, lineHeight: 22 },
  acoes: { gap: 10, marginTop: 24, marginBottom: 48 },
}));

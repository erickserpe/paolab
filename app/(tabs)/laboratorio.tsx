import React, { useCallback, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CategoriaPao, Fornada } from '../../src/types/dominio';
import { alternarFavorito, listarFornadas } from '../../src/db/repos/fornadas';
import { FornadaCard } from '../../components/FornadaCard';
import { ChipSelect } from '../../components/ChipSelect';
import { BotaoPrimario } from '../../components/BotaoPrimario';
import { criarEstilos, useTema } from '../../src/theme';

type Filtro = 'Todos' | 'Favoritos' | CategoriaPao;

// Tela 3 — Laboratório: histórico completo de fornadas, com busca, filtros, favoritar e acesso aos detalhes.
export default function LaboratorioScreen() {
  const t = useTema();
  const styles = useStyles();
  const [fornadas, setFornadas] = useState<Fornada[]>([]);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('Todos');

  const carregarHistorico = async () => {
    setFornadas(await listarFornadas());
  };

  useFocusEffect(
    useCallback(() => {
      carregarHistorico();
    }, []),
  );

  const handleFavorito = async (item: Fornada) => {
    await alternarFavorito(item.id, item.favorito);
    carregarHistorico();
  };

  if (fornadas.length === 0) {
    return (
      <View style={[styles.container, styles.vazio]}>
        <Ionicons name="flask-outline" size={48} color={t.cores.textoSuave} />
        <Text style={styles.tituloVazio}>Sua bancada está pronta para o primeiro lote</Text>
        <Text style={styles.textoVazio}>Cada fornada registrada aparece aqui, com hidratação, clima e avaliação.</Text>
        <View style={styles.botaoVazio}>
          <BotaoPrimario titulo="+ Registrar a Primeira Fornada" onPress={() => router.navigate('/novo')} />
        </View>
      </View>
    );
  }

  // Categorias que aparecem no histórico viram filtros, além de "Todos" e "Favoritos"
  const categorias = Array.from(new Set(fornadas.map((e) => e.categoria)));
  const opcoesFiltro: Filtro[] = ['Todos', 'Favoritos', ...categorias];

  const termo = busca.trim().toLowerCase();
  const filtrados = fornadas.filter((e) => {
    if (filtro === 'Favoritos' && !e.favorito) return false;
    if (filtro !== 'Todos' && filtro !== 'Favoritos' && e.categoria !== filtro) return false;
    if (!termo) return true;
    return `${e.nome} ${e.categoria} ${e.observacoes ?? ''}`.toLowerCase().includes(termo);
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <Text style={styles.resumo}>
              {fornadas.length === 1 ? '1 fornada registrada' : `${fornadas.length} fornadas registradas`}
            </Text>
            <View style={styles.busca}>
              <Ionicons name="search" size={18} color={t.cores.textoSuave} />
              <TextInput
                style={styles.buscaInput}
                value={busca}
                onChangeText={setBusca}
                placeholder="Buscar por nome, categoria ou nota..."
                placeholderTextColor={t.cores.textoSuave}
              />
            </View>
            <ChipSelect
              opcoes={opcoesFiltro.map((f) => ({
                valor: f,
                rotulo:
                  f === 'Todos'
                    ? `Todos (${fornadas.length})`
                    : f === 'Favoritos'
                      ? `★ Favoritos (${fornadas.filter((e) => e.favorito).length})`
                      : f,
              }))}
              selecionado={filtro}
              onSelecionar={setFiltro}
            />
          </View>
        }
        ListEmptyComponent={<Text style={styles.semResultado}>Nenhuma fornada encontrada com esse filtro.</Text>}
        renderItem={({ item }) => (
          <FornadaCard
            fornada={item}
            onPress={() => router.push(`/fornada/${item.id}`)}
            onToggleFavorito={() => handleFavorito(item)}
          />
        )}
      />
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  container: { flex: 1, backgroundColor: t.cores.fundo },
  lista: { padding: 16 },
  cabecalho: { gap: 12, marginBottom: 12 },
  resumo: { color: t.cores.textoSuave, fontFamily: t.fontes.mono, fontSize: 13 },
  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: t.cores.superficie,
    borderWidth: 1,
    borderColor: t.cores.borda,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  buscaInput: { flex: 1, paddingVertical: 10, fontSize: 15, color: t.cores.texto },
  semResultado: { color: t.cores.textoSuave, textAlign: 'center', marginTop: 24 },
  vazio: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  tituloVazio: {
    fontFamily: t.fontes.titulo,
    fontSize: 22,
    color: t.cores.texto,
    textAlign: 'center',
    marginTop: 12,
  },
  textoVazio: { color: t.cores.textoSuave, fontSize: 15, textAlign: 'center', marginTop: 8 },
  botaoVazio: { alignSelf: 'stretch', marginTop: 20 },
}));

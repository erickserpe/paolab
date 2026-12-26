import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { excluirFarinha, listarFarinhas } from '../../src/db/repos/farinhas';
import { FarinhaComUso } from '../../src/types/dominio';
import { FarinhaCard } from '../../components/FarinhaCard';
import { BotaoPrimario } from '../../components/BotaoPrimario';
import { ConfirmarModal } from '../../components/ConfirmarModal';
import { criarEstilos } from '../../src/theme';

// Despensa de Farinhas: lista, abre o cadastro/edição e exclui (só se nenhuma fornada usar a farinha).
export default function ListaFarinhasScreen() {
  const styles = useStyles();
  const [farinhas, setFarinhas] = useState<FarinhaComUso[]>([]);
  const [paraExcluir, setParaExcluir] = useState<FarinhaComUso | null>(null);

  const carregar = async () => setFarinhas(await listarFarinhas());

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, []),
  );

  const confirmarExclusao = async () => {
    if (!paraExcluir) return;
    const alvo = paraExcluir;
    setParaExcluir(null);
    const resultado = await excluirFarinha(alvo.id);
    if (!resultado.ok) {
      Alert.alert(
        'Farinha em uso',
        `"${alvo.nome}" está em ${resultado.emUso} fornada(s). Troque a farinha dessas fornadas antes de excluir.`,
      );
      return;
    }
    carregar();
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={farinhas}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Text style={styles.resumo}>
            {farinhas.length === 1 ? '1 farinha cadastrada' : `${farinhas.length} farinhas cadastradas`}
          </Text>
        }
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma farinha na despensa ainda.</Text>}
        renderItem={({ item }) => (
          <FarinhaCard
            farinha={item}
            totalFornadas={item.totalFornadas}
            onPress={() => router.push({ pathname: '/farinhas/cadastro', params: { id: item.id } })}
            onExcluir={() => setParaExcluir(item)}
          />
        )}
      />
      <View style={styles.rodape}>
        <BotaoPrimario titulo="+ Cadastrar Nova Farinha" onPress={() => router.push('/farinhas/cadastro')} />
      </View>

      <ConfirmarModal
        visivel={paraExcluir !== null}
        titulo={`Excluir ${paraExcluir?.nome ?? ''}?`}
        mensagem="A farinha sai da despensa. Essa ação não pode ser desfeita."
        textoConfirmar="Excluir Farinha"
        textoCancelar="Manter Farinha"
        onConfirmar={confirmarExclusao}
        onCancelar={() => setParaExcluir(null)}
      />
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  container: { flex: 1, backgroundColor: t.cores.fundo },
  lista: { padding: 16, paddingBottom: 100 },
  resumo: { color: t.cores.textoSuave, marginBottom: 12 },
  vazio: { color: t.cores.textoSuave, textAlign: 'center', marginTop: 40 },
  rodape: { position: 'absolute', left: 16, right: 16, bottom: 20 },
}));

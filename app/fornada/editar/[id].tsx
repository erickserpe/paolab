import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FornadaInput } from '../../../src/types/dominio';
import { atualizarFornada, obterFornada } from '../../../src/db/repos/fornadas';
import { FornadaForm } from '../../../components/FornadaForm';
import { criarEstilos, useTema } from '../../../src/theme';

// Edição de uma fornada: carrega o registro e reaproveita o mesmo formulário do cadastro.
export default function EditarFornadaScreen() {
  const t = useTema();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [inicial, setInicial] = useState<FornadaInput | null>(null);

  useEffect(() => {
    obterFornada(id).then((exp) => {
      if (!exp) {
        router.back();
        return;
      }
      const { id: _id, farinha: _farinha, ...dados } = exp;
      setInicial(dados);
    });
  }, [id]);

  if (!inicial) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={t.cores.primaria} size="large" />
      </View>
    );
  }

  const salvar = async (dados: FornadaInput) => {
    await atualizarFornada(id, dados);
    router.back();
  };

  return <FornadaForm inicial={inicial} textoBotao="Salvar Alterações" onSalvar={salvar} />;
}

const useStyles = criarEstilos((t) => ({
  centro: { flex: 1, backgroundColor: t.cores.fundo, justifyContent: 'center', alignItems: 'center' },
}));

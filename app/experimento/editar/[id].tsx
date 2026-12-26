import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ExperimentoInput } from '../../../src/types/bread';
import { getExperimentoById, updateExperimento } from '../../../src/services/db';
import { ExperimentoForm } from '../../../components/ExperimentoForm';
import { criarEstilos, useTema } from '../../../src/theme';

// Edição de uma fornada: carrega o registro e reaproveita o mesmo formulário do cadastro.
export default function EditarExperimentoScreen() {
  const t = useTema();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [inicial, setInicial] = useState<ExperimentoInput | null>(null);

  useEffect(() => {
    getExperimentoById(Number(id)).then((exp) => {
      if (!exp) {
        router.back();
        return;
      }
      const { id: _id, ...dados } = exp;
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

  const salvar = async (dados: ExperimentoInput) => {
    await updateExperimento(Number(id), dados);
    router.back();
  };

  return <ExperimentoForm inicial={inicial} textoBotao="Salvar Alterações" onSalvar={salvar} />;
}

const useStyles = criarEstilos((t) => ({
  centro: { flex: 1, backgroundColor: t.cores.fundo, justifyContent: 'center', alignItems: 'center' },
}));

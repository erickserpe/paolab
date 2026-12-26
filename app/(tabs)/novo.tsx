import React, { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { FornadaInput } from '../../src/types/dominio';
import { criarFornada } from '../../src/db/repos/fornadas';
import { FornadaForm } from '../../components/FornadaForm';

// Tela 2 — Nova Fornada: cadastro de uma fornada com farinha, métricas, clima e avaliação sensorial.
export default function NovaFornadaScreen() {
  // Trocar a chave remonta o formulário vazio depois de salvar
  const [chaveFormulario, setChaveFormulario] = useState(0);

  const salvar = async (dados: FornadaInput) => {
    const id = await criarFornada(dados);
    setChaveFormulario((k) => k + 1);
    Alert.alert('Fornada registrada!', `"${dados.nome}" foi salva no diário.`, [
      { text: 'Registrar outra' },
      { text: 'Ver ficha técnica', onPress: () => router.push(`/fornada/${id}`) },
      { text: 'Ir para o Laboratório', onPress: () => router.navigate('/laboratorio') },
    ]);
  };

  return <FornadaForm key={chaveFormulario} textoBotao="Salvar Fornada" onSalvar={salvar} />;
}

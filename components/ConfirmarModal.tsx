import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BotaoPrimario } from './BotaoPrimario';
import { criarEstilos, useTema } from '../src/theme';

type ConfirmarModalProps = {
  visivel: boolean;
  titulo: string;
  mensagem: string;
  textoConfirmar: string;
  textoCancelar?: string;
  onConfirmar: () => void;
  onCancelar: () => void;
};

// Folha de confirmação que sobe de baixo da tela, para ações que não podem ser desfeitas.
export function ConfirmarModal({
  visivel,
  titulo,
  mensagem,
  textoConfirmar,
  textoCancelar = 'Cancelar',
  onConfirmar,
  onCancelar,
}: ConfirmarModalProps) {
  const t = useTema();
  const styles = useStyles();
  return (
    <Modal visible={visivel} transparent animationType="slide" onRequestClose={onCancelar}>
      <Pressable style={styles.fundo} onPress={onCancelar}>
        <Pressable style={styles.folha} onPress={() => {}}>
          <View style={styles.alca} />
          <View style={styles.icone}>
            <Ionicons name="trash-outline" size={26} color={t.cores.perigo} />
          </View>
          <Text style={styles.titulo}>{titulo}</Text>
          <Text style={styles.mensagem}>{mensagem}</Text>
          <View style={styles.botoes}>
            <BotaoPrimario titulo={textoConfirmar} variante="perigo" onPress={onConfirmar} />
            <BotaoPrimario titulo={textoCancelar} variante="secundario" onPress={onCancelar} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const useStyles = criarEstilos((t) => ({
  fundo: { flex: 1, backgroundColor: t.cores.sombra, justifyContent: 'flex-end' },
  folha: {
    backgroundColor: t.cores.fundo,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 36,
    alignItems: 'center',
  },
  alca: { width: 40, height: 4, borderRadius: 2, backgroundColor: t.cores.borda, marginBottom: 16 },
  icone: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: t.cores.perigoSuave,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  titulo: { fontSize: 24, fontFamily: t.fontes.titulo, color: t.cores.texto, textAlign: 'center' },
  mensagem: { fontSize: 15, color: t.cores.texto, textAlign: 'center', marginTop: 8, lineHeight: 21 },
  botoes: { alignSelf: 'stretch', gap: 10, marginTop: 20 },
}));

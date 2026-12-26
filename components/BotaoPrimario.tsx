import React from 'react';
import { Pressable, Text } from 'react-native';
import { criarEstilos } from '../src/theme';

type Variante = 'primario' | 'secundario' | 'perigo';

type BotaoPrimarioProps = {
  titulo: string;
  onPress: () => void;
  desabilitado?: boolean;
  variante?: Variante;
};

// Botão de ação do app. `primario` = marrom "crosta" (padrão), `secundario` = contorno,
// `perigo` = vermelho para ações destrutivas (ex.: excluir).
export function BotaoPrimario({ titulo, onPress, desabilitado = false, variante = 'primario' }: BotaoPrimarioProps) {
  const styles = useStyles();
  return (
    <Pressable
      onPress={onPress}
      disabled={desabilitado}
      style={({ pressed }) => [styles.botao, styles[variante], (pressed || desabilitado) && styles.opaco]}
    >
      <Text style={[styles.texto, variante === 'secundario' && styles.textoSecundario]}>{titulo}</Text>
    </Pressable>
  );
}

const useStyles = criarEstilos((t) => ({
  botao: { borderRadius: 8, padding: 14, alignItems: 'center', borderWidth: 1.5 },
  primario: { backgroundColor: t.cores.primaria, borderColor: t.cores.primaria },
  secundario: { backgroundColor: t.cores.superficie, borderColor: t.cores.primaria },
  perigo: { backgroundColor: t.cores.perigo, borderColor: t.cores.perigo },
  opaco: { opacity: 0.6 },
  texto: { color: t.cores.textoSobrePrimaria, fontSize: 16, fontWeight: 'bold' },
  textoSecundario: { color: t.cores.primaria },
}));

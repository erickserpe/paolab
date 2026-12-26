import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { criarEstilos, useTema } from '../src/theme';

type FormFieldProps = TextInputProps & {
  label: string;
  dica?: string;
  erro?: string;
};

// Campo de formulário (rótulo + input). Aceita todas as props de um TextInput.
// Quando recebe `erro`, pinta a borda de vermelho e mostra a mensagem embaixo do campo.
export function FormField({ label, dica, erro, style, ...inputProps }: FormFieldProps) {
  const t = useTema();
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {dica ? <Text style={styles.dica}>{dica}</Text> : null}
      <TextInput
        style={[styles.input, erro ? styles.inputErro : null, style]}
        placeholderTextColor={t.cores.textoSuave}
        {...inputProps}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const useStyles = criarEstilos((t) => ({
  container: { marginTop: 12 },
  label: { fontSize: 14, fontWeight: 'bold', color: t.cores.texto, marginBottom: 4 },
  dica: { fontSize: 12, color: t.cores.textoSuave, marginBottom: 4 },
  input: {
    backgroundColor: t.cores.superficie,
    borderWidth: 1,
    borderColor: t.cores.borda,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: t.cores.texto,
  },
  inputErro: { borderColor: t.cores.perigo, borderWidth: 1.5 },
  erro: { color: t.cores.perigo, fontSize: 13, marginTop: 4 },
}));

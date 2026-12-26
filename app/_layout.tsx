import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useFonts } from 'expo-font';
import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { Fraunces_700Bold } from '@expo-google-fonts/fraunces/700Bold';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono/500Medium';
import { JetBrainsMono_700Bold } from '@expo-google-fonts/jetbrains-mono/700Bold';
import { initDatabase, seedMocksSeVazio } from '../src/services/db';
import { criarEstilos, ThemeProvider, useTema } from '../src/theme';

// Layout raiz: o tema envolve o app inteiro.
export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppConteudo />
    </ThemeProvider>
  );
}

// Carrega as fontes do design system e prepara o banco local antes de montar a navegação.
// Define a pilha principal — as abas ficam em "(tabs)" e os detalhes abrem por cima delas.
function AppConteudo() {
  const t = useTema();
  const styles = useStyles();
  const [pronto, setPronto] = useState(false);
  const [erroDb, setErroDb] = useState<string | null>(null);
  // Se as fontes falharem, o app segue com a fonte do sistema em vez de travar
  const [fontesCarregadas, erroFontes] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
  });

  useEffect(() => {
    const preparar = async () => {
      try {
        await initDatabase();
        await seedMocksSeVazio();
      } catch (err) {
        console.error('Erro detalhado do SQLite:', err);
        setErroDb(String(err));
      } finally {
        setPronto(true);
      }
    };
    preparar();
  }, []);

  // Pinta o fundo da janela nativa com a cor do tema (evita o "clarão" branco no modo escuro)
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(t.cores.fundo).catch(() => {});
  }, [t.cores.fundo]);

  if (!pronto || (!fontesCarregadas && !erroFontes)) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={t.cores.primaria} size="large" />
        <Text style={styles.texto}>Preparando Laboratório...</Text>
      </View>
    );
  }

  if (erroDb) {
    return (
      <View style={styles.centro}>
        <Text style={[styles.texto, styles.erroTitulo]}>Ops! Erro no Banco de Dados:</Text>
        <Text style={styles.texto}>{erroDb}</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style={t.esquema === 'escuro' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: t.cores.fundo },
          headerTintColor: t.cores.texto,
          headerTitleStyle: { fontFamily: t.fontes.titulo, fontSize: 20 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: t.cores.fundo },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="experimento/[id]" options={{ title: 'Detalhes do Experimento' }} />
        <Stack.Screen name="experimento/editar/[id]" options={{ title: 'Editar Fornada' }} />
        <Stack.Screen name="farinhas/index" options={{ title: 'Despensa de Farinhas' }} />
        <Stack.Screen name="farinhas/cadastro" options={{ title: 'Nova Farinha' }} />
      </Stack>
    </>
  );
}

const useStyles = criarEstilos((t) => ({
  centro: { flex: 1, backgroundColor: t.cores.fundo, justifyContent: 'center', alignItems: 'center', padding: 20 },
  texto: { color: t.cores.texto, marginTop: 12, textAlign: 'center' },
  erroTitulo: { color: t.cores.perigo, fontWeight: 'bold' },
}));

import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../../src/theme';

// Layout das abas. O `title` de cada tela define o título do header e o rótulo da aba.
export default function TabsLayout() {
  const t = useTema();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: t.cores.fundo },
        headerTintColor: t.cores.texto,
        headerTitleStyle: { fontFamily: t.fontes.titulo, fontSize: 22 },
        headerShadowVisible: false,
        tabBarActiveTintColor: t.cores.primaria,
        tabBarInactiveTintColor: t.cores.textoSuave,
        tabBarStyle: { backgroundColor: t.cores.superficie, borderTopColor: t.cores.borda },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Painel',
          tabBarIcon: ({ color, size }) => <Ionicons name="analytics-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="novo"
        options={{
          title: 'Novo Pão',
          tabBarIcon: ({ color, size }) => <Ionicons name="add-circle-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="laboratorio"
        options={{
          title: 'Laboratório',
          tabBarIcon: ({ color, size }) => <Ionicons name="journal-outline" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

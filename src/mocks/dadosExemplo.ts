import { ExperimentoV1 } from '../db/converterV1';
import { EXPERIMENTOS_MOCK as EXPERIMENTOS_V1, FARINHAS_MOCK } from './experimentos';

// Dados de exemplo, no formato da v1, usados só em desenvolvimento quando o banco novo está vazio.
// O farinha_id aponta para a posição da farinha na lista (1 = primeira).
export { FARINHAS_MOCK };
export const EXPERIMENTOS_MOCK: ExperimentoV1[] = EXPERIMENTOS_V1;

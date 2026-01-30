using { com.industrial.rnd as my } from '../db/schema';

service RndService {

    // API CRUD estándar
    entity Specifications as projection on my.MaterialSpecs;

    // Acción para invocar a la IA Real
    action generateInsight(specID: UUID) returns my.AIAnalysis;
}
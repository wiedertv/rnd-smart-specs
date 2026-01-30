namespace com.industrial.rnd;

using { cuid, managed } from '@sap/cds/common';

// --- MAIN ENTITY ---
entity MaterialSpecs : cuid, managed {
    projectCode : String(20);
    material    : String(50);
    description : LargeString;
    
    // CHANGE HERE: We no longer use 'Composition of one', we use the direct type.
    // This saves the data as a structure within the same entity (or JSON in HANA)
    analysis    : AIAnalysis; 
    
    status      : Status default 'DRAFT';
}

type AIAnalysis {
    summary      : LargeString;
    riskScore    : Integer;
    category     : String(50);
    suggestions  : LargeString;
}

type Status : String enum {
    DRAFT; PROCESSING; COMPLETED; FAILED;
}